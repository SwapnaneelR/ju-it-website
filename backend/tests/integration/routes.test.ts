import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import mongoose from "mongoose";
import request from "supertest";
import { createApp } from "../../src/app";
import type { DriveFile } from "../../src/services/drive.service";

/** Stands in for Google Drive. */
const drive = vi.hoisted(() => ({
  files: new Map<string, DriveFile>(),
  shared: new Set<string>(),
}));

vi.mock("../../src/services/drive.service", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../src/services/drive.service")>()),
  createUploadSession: async () => "https://upload.example/session",
  getFile: async (id: string) => drive.files.get(id) ?? null,
  shareWithLink: async (id: string) => void drive.shared.add(id),
  trashFile: async (id: string) => {
    const file = drive.files.get(id);
    if (file) file.trashed = true;
  },
}));

/** A file as it looks once the browser has uploaded it. */
function uploaded(changes: Partial<DriveFile> = {}): string {
  const id = `file-${drive.files.size + 1}`;
  drive.files.set(id, {
    id,
    name: "test.pdf",
    mimeType: "application/pdf",
    size: 100,
    parents: ["test-folder"],
    trashed: false,
    ...changes,
  });
  return id;
}

const testUri = process.env.TEST_MONGODB_URI ?? "";

function deriveTestDbName(uri: string): string {
  try {
    const name = new URL(uri).pathname.replace(/^\//, "").trim();
    return name ? `${name}_test` : "ju_it_test";
  } catch {
    return "ju_it_test";
  }
}

// Integration tests connect to your configured MongoDB (set MONGODB_URI in
// .env) using a separate `<db>_test` database. They skip when no URI is set.
const describeDb = testUri ? describe : describe.skip;

describeDb("integration routes", () => {
  let app: ReturnType<typeof createApp>;

  beforeAll(async () => {
    await mongoose.connect(testUri, { dbName: deriveTestDbName(testUri) });
    app = createApp();
  });

  afterAll(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.dropDatabase();
      await mongoose.disconnect();
    }
  });

  afterEach(async () => {
    const { collections } = mongoose.connection;
    drive.files.clear();
    drive.shared.clear();
    await Promise.all(
      Object.values(collections).map((collection) => collection.deleteMany({})),
    );
  });

  const ROOT = {
    username: "root",
    email: "root@ju.edu",
    password: "secret123",
  };

  async function registerSuperAdmin(): Promise<void> {
    const res = await request(app).post("/api/auth/register").send(ROOT);
    expect(res.status).toBe(201);
  }

  async function login(email: string, password = "secret123") {
    return request(app).post("/api/auth/login").send({ email, password });
  }

  async function superToken(): Promise<string> {
    await registerSuperAdmin();
    const res = await login(ROOT.email);
    expect(res.status).toBe(200);
    return res.body.token as string;
  }

  function auth(token: string): string {
    return `Bearer ${token}`;
  }

  /** Post a notice for an uploaded file, as the admin form does. */
  function postNotice(
    token: string,
    fields: Record<string, string>,
    driveFileId = uploaded(),
  ) {
    return request(app)
      .post("/addnotice")
      .set("Authorization", auth(token))
      .send({ ...fields, driveFileId });
  }

  describe("auth routes", () => {
    it("reports setup required on an empty database", async () => {
      const res = await request(app).get("/api/auth/setup-required");
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ required: true });
    });

    it("makes the first registration an approved super admin without the hash", async () => {
      const res = await request(app).post("/api/auth/register").send(ROOT);
      expect(res.status).toBe(201);
      expect(res.body.admin.role).toBe("super_admin");
      expect(res.body.admin.status).toBe("approved");
      expect(res.body.admin).not.toHaveProperty("passwordHash");

      const setup = await request(app).get("/api/auth/setup-required");
      expect(setup.body).toEqual({ required: false });
    });

    it("rejects duplicate email or username with 409", async () => {
      await registerSuperAdmin();
      const res = await request(app)
        .post("/api/auth/register")
        .send({ ...ROOT, username: "root2" });
      expect(res.status).toBe(409);
      expect(res.body.success).toBe(false);
    });

    it("rejects an invalid registration payload with 400", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send({ username: "", email: "nope", password: "123" });
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("logs in and returns the current admin without the hash", async () => {
      await registerSuperAdmin();

      const bad = await login(ROOT.email, "wrong-password");
      expect(bad.status).toBe(401);

      const ok = await login(ROOT.email);
      expect(ok.status).toBe(200);
      expect(typeof ok.body.token).toBe("string");
      expect(ok.body.admin).not.toHaveProperty("passwordHash");

      const me = await request(app)
        .get("/api/auth/me")
        .set("Authorization", auth(ok.body.token as string));
      expect(me.status).toBe(200);
      expect(me.body.admin.email).toBe(ROOT.email);
    });

    it("keeps the second registration pending and blocks its login", async () => {
      await registerSuperAdmin();
      const reg = await request(app)
        .post("/api/auth/register")
        .send({
          username: "second",
          email: "second@ju.edu",
          password: "secret123",
        });
      expect(reg.status).toBe(201);
      expect(reg.body.admin.status).toBe("pending");

      const res = await login("second@ju.edu");
      expect(res.status).toBe(403);
    });

    it("requires auth for /me", async () => {
      const res = await request(app).get("/api/auth/me");
      expect(res.status).toBe(401);
    });
  });

  describe("notice routes", () => {
    it("requires authentication to create a notice", async () => {
      const res = await request(app).post("/addnotice").send({ title: "x" });
      expect(res.status).toBe(401);
    });

    it("creates, lists, and fetches a published notice", async () => {
      const token = await superToken();
      const created = await postNotice(token, {
        title: "Exam schedule",
        description: "Final exams",
        category: "Academics",
        status: "published",
        expiresAt: "never",
      });

      expect(created.status).toBe(201);
      const id = created.body.data.id as string;
      expect(id).toBeTruthy();
      expect(created.body.data.created_by).toBeTruthy();

      const listed = await request(app).get("/notices");
      expect(listed.status).toBe(200);
      expect(listed.body.success).toBe(true);
      expect(listed.body.pagination.total).toBe(1);
      expect(listed.body.data[0].id).toBe(id);

      const single = await request(app).get(`/notices/${id}`);
      expect(single.status).toBe(200);
      expect(single.body.data.title).toBe("Exam schedule");
    });

    it("escapes regex metacharacters in search", async () => {
      const token = await superToken();
      await postNotice(token, { title: "Fee notice", expiresAt: "never" });

      const res = await request(app).get("/notices").query({ search: ".*" });
      expect(res.status).toBe(200);
      expect(res.body.pagination.total).toBe(0);
    });

    it("rejects invalid pagination and invalid expiry", async () => {
      const token = await superToken();

      const badLimit = await request(app).get("/notices").query({ limit: 999 });
      expect(badLimit.status).toBe(400);

      const badExpiry = await postNotice(token, {
        title: "Bad expiry",
        expiresAt: "not-a-date",
      });
      expect(badExpiry.status).toBe(400);
    });

    it("lists archived notices only for authenticated users", async () => {
      const token = await superToken();
      await postNotice(token, {
        title: "Old",
        status: "archived",
        expiresAt: "never",
      });

      const unauth = await request(app).get("/notices/archive");
      expect(unauth.status).toBe(401);

      const res = await request(app)
        .get("/notices/archive")
        .set("Authorization", auth(token));
      expect(res.status).toBe(200);
      expect(res.body.pagination.total).toBe(1);
    });

    it("rejects a new notice without an attachment", async () => {
      const token = await superToken();
      const res = await request(app)
        .post("/addnotice")
        .set("Authorization", auth(token))
        .send({ title: "No file" });
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/attachment/i);
    });

    it("lets any admin publish, pin, and delete another admin's draft", async () => {
      const token = await superToken();
      await request(app)
        .post("/api/admins")
        .set("Authorization", auth(token))
        .send({ username: "mod", email: "mod@ju.edu", password: "secret123" });
      const mod = (await login("mod@ju.edu")).body.token as string;

      const draft = await postNotice(token, { title: "Draft", status: "draft" });
      const id = draft.body.data.id as string;
      expect((await request(app).get("/notices")).body.pagination.total).toBe(0);

      const drafts = await request(app)
        .get("/notices/manage")
        .query({ tab: "drafts" })
        .set("Authorization", auth(mod));
      expect(drafts.body.data[0].created_by_name).toBe("root");

      const published = await request(app)
        .put(`/notices/${id}`)
        .set("Authorization", auth(mod))
        .send({ status: "published", isPinned: "true" });
      expect(published.status).toBe(200);
      expect(published.body.data.is_pinned).toBe(true);
      expect(published.body.data.title).toBe("Draft");
      expect(new Date(published.body.data.created_at).getTime()).toBeGreaterThan(
        new Date(draft.body.data.created_at).getTime(),
      );
      expect((await request(app).get("/notices")).body.pagination.total).toBe(1);

      const removed = await request(app)
        .delete(`/notices/${id}`)
        .set("Authorization", auth(mod));
      expect(removed.status).toBe(200);
      expect((await request(app).get("/notices")).body.pagination.total).toBe(0);
    });

    it("gives an upload link only to admins, for allowed files", async () => {
      const file = { name: "a.pdf", mimeType: "application/pdf", size: 100 };
      expect((await request(app).post("/attachments/upload-link").send(file)).status).toBe(401);

      const token = await superToken();
      const link = (changes: object) =>
        request(app)
          .post("/attachments/upload-link")
          .set("Authorization", auth(token))
          .send({ ...file, ...changes });

      expect((await link({})).body.uploadUrl).toBe("https://upload.example/session");
      expect((await link({ mimeType: "text/html" })).status).toBe(400);
      expect((await link({ size: 6 * 1024 * 1024 })).status).toBe(400);
    });

    it("shares the file and links to it, then trashes it with the notice", async () => {
      const token = await superToken();
      const fileId = uploaded();
      const created = await postNotice(token, { title: "Drive" }, fileId);

      expect(created.body.data.attachment_url).toBe(
        `https://drive.google.com/file/d/${fileId}/view`,
      );
      expect(created.body.data.attachment_download_url).toContain(fileId);
      expect(drive.shared.has(fileId)).toBe(true);

      await request(app)
        .delete(`/notices/${created.body.data.id}`)
        .set("Authorization", auth(token));
      expect(drive.files.get(fileId)?.trashed).toBe(true);
    });

    it("trashes the old file when it is replaced", async () => {
      const token = await superToken();
      const first = uploaded();
      const created = await postNotice(token, { title: "Replace" }, first);
      const second = uploaded({ mimeType: "image/png" });

      const res = await request(app)
        .put(`/notices/${created.body.data.id}`)
        .set("Authorization", auth(token))
        .send({ driveFileId: second });

      expect(res.body.data.attachment_type).toBe("png");
      expect(res.body.data.attachment_url).toContain(second);
      expect(drive.files.get(first)?.trashed).toBe(true);
      expect(drive.files.get(second)?.trashed).toBe(false);
    });

    it("refuses files it did not upload, or that another notice uses", async () => {
      const token = await superToken();

      const outside = uploaded({ parents: ["elsewhere"] });
      expect((await postNotice(token, { title: "Outside" }, outside)).status).toBe(400);
      expect(drive.files.get(outside)?.trashed).toBe(false);

      const used = uploaded();
      await postNotice(token, { title: "First" }, used);
      expect((await postNotice(token, { title: "Second" }, used)).status).toBe(400);
      expect(drive.files.get(used)?.trashed).toBe(false);

      const unsafe = await postNotice(token, { title: "Path" }, "../secrets");
      expect(unsafe.status).toBe(400);
    });

    it("trashes the upload when the notice is rejected", async () => {
      const token = await superToken();

      const noTitle = uploaded();
      await postNotice(token, { title: "" }, noTitle);
      expect(drive.files.get(noTitle)?.trashed).toBe(true);

      const badExpiry = uploaded();
      await postNotice(token, { title: "x", expiresAt: "not-a-date" }, badExpiry);
      expect(drive.files.get(badExpiry)?.trashed).toBe(true);

      const tooBig = uploaded({ size: 6 * 1024 * 1024 });
      expect((await postNotice(token, { title: "Big" }, tooBig)).status).toBe(400);
      expect(drive.files.get(tooBig)?.trashed).toBe(true);
    });

    it("requires a login to manage, edit, or delete notices", async () => {
      const id = new mongoose.Types.ObjectId().toString();
      expect((await request(app).get("/notices/manage")).status).toBe(401);
      expect((await request(app).put(`/notices/${id}`)).status).toBe(401);
      expect((await request(app).delete(`/notices/${id}`)).status).toBe(401);
    });

    it("returns 404 for invalid or missing notice ids", async () => {
      const invalid = await request(app).get("/notices/not-an-id");
      expect(invalid.status).toBe(404);

      const missingId = new mongoose.Types.ObjectId().toString();
      const missing = await request(app).get(`/notices/${missingId}`);
      expect(missing.status).toBe(404);
    });
  });

  describe("admin routes", () => {
    it("requires authentication", async () => {
      const res = await request(app).get("/api/admins");
      expect(res.status).toBe(401);
    });

    it("forbids non-super-admin tokens", async () => {
      const token = await superToken();
      const created = await request(app)
        .post("/api/admins")
        .set("Authorization", auth(token))
        .send({ username: "mod", email: "mod@ju.edu", password: "secret123" });
      expect(created.status).toBe(201);

      const modLogin = await login("mod@ju.edu");
      expect(modLogin.status).toBe(200);

      const res = await request(app)
        .get("/api/admins")
        .set("Authorization", auth(modLogin.body.token as string));
      expect(res.status).toBe(403);
    });

    it("lists pending registrations, approves one, and rejects another", async () => {
      const token = await superToken();

      await request(app)
        .post("/api/auth/register")
        .send({
          username: "pending1",
          email: "p1@ju.edu",
          password: "secret123",
        });
      const pending = await request(app)
        .get("/api/admins/pending")
        .set("Authorization", auth(token));
      expect(pending.status).toBe(200);
      expect(pending.body.admins).toHaveLength(1);

      const approveId = pending.body.admins[0]._id as string;
      const approved = await request(app)
        .post(`/api/admins/${approveId}/approve`)
        .set("Authorization", auth(token));
      expect(approved.status).toBe(200);
      expect(approved.body.admin.status).toBe("approved");

      const nowApproved = await login("p1@ju.edu");
      expect(nowApproved.status).toBe(200);

      await request(app)
        .post("/api/auth/register")
        .send({
          username: "pending2",
          email: "p2@ju.edu",
          password: "secret123",
        });
      const pending2 = await request(app)
        .get("/api/admins/pending")
        .set("Authorization", auth(token));
      const rejectId = pending2.body.admins[0]._id as string;
      const rejected = await request(app)
        .delete(`/api/admins/${rejectId}/reject`)
        .set("Authorization", auth(token));
      expect(rejected.status).toBe(200);
      expect(rejected.body.message).toMatch(/rejected/i);
    });

    it("validates object ids and prevents self-deletion", async () => {
      const token = await superToken();

      const invalid = await request(app)
        .delete("/api/admins/not-an-id")
        .set("Authorization", auth(token));
      expect(invalid.status).toBe(400);

      const me = await request(app)
        .get("/api/auth/me")
        .set("Authorization", auth(token));
      const selfId = me.body.admin._id as string;
      const self = await request(app)
        .delete(`/api/admins/${selfId}`)
        .set("Authorization", auth(token));
      expect(self.status).toBe(400);
    });

    it("creates and updates an admin, rejecting conflicts", async () => {
      const token = await superToken();
      const created = await request(app)
        .post("/api/admins")
        .set("Authorization", auth(token))
        .send({ username: "ops", email: "ops@ju.edu", password: "secret123" });
      expect(created.status).toBe(201);
      const id = created.body.admin._id as string;

      const updated = await request(app)
        .put(`/api/admins/${id}`)
        .set("Authorization", auth(token))
        .send({ username: "ops2" });
      expect(updated.status).toBe(200);
      expect(updated.body.admin.username).toBe("ops2");

      const conflict = await request(app)
        .put(`/api/admins/${id}`)
        .set("Authorization", auth(token))
        .send({ email: ROOT.email });
      expect(conflict.status).toBe(409);
    });
  });

  describe("alumni routes", () => {
    type AlumniRow = {
      name: string;
      company: string | null;
      linkedin_url: string | null;
      batch: number;
    };

    function createAlum(token: string, body: Record<string, unknown>) {
      return request(app)
        .post("/api/alumni")
        .set("Authorization", auth(token))
        .send(body);
    }

    it("returns an empty default on an empty database", async () => {
      const res = await request(app).get("/api/alumni");
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        success: true,
        data: [],
        batch: null,
        batches: [],
      });
    });

    it("requires auth to create, update, delete, or import", async () => {
      const id = new mongoose.Types.ObjectId().toString();
      expect(
        (await request(app).post("/api/alumni").send({ name: "x", batch: 2020 }))
          .status,
      ).toBe(401);
      expect(
        (await request(app).put(`/api/alumni/${id}`).send({ name: "y" }))
          .status,
      ).toBe(401);
      expect((await request(app).delete(`/api/alumni/${id}`)).status).toBe(401);
      expect(
        (
          await request(app)
            .post("/api/alumni/import")
            .send({ items: [{ name: "x", batch: 2020 }], mode: "append" })
        ).status,
      ).toBe(401);
    });

    it("defaults to the latest batch and filters by batch and search", async () => {
      const token = await superToken();
      await createAlum(token, { name: "Zara", company: "Acme", batch: 2020 });
      const latest = await createAlum(token, {
        name: "Alice",
        company: "Beta",
        batch: 2024,
        linkedin_url: "https://www.linkedin.com/in/alice",
      });
      expect(latest.status).toBe(201);
      await createAlum(token, { name: "Bob", batch: 2024 });

      const all = await request(app).get("/api/alumni");
      expect(all.body.batch).toBe(2024);
      expect(all.body.batches).toEqual([2024, 2020]);
      expect((all.body.data as AlumniRow[]).map((row) => row.name)).toEqual([
        "Alice",
        "Bob",
      ]);

      const searched = await request(app)
        .get("/api/alumni")
        .query({ batch: 2024, search: "beta" });
      expect(searched.body.data).toHaveLength(1);
      expect(searched.body.data[0].name).toBe("Alice");
    });

    it("updates and deletes an alum", async () => {
      const token = await superToken();
      const created = await createAlum(token, { name: "Alice", batch: 2024 });
      const id = created.body.data.id as string;

      const updated = await request(app)
        .put(`/api/alumni/${id}`)
        .set("Authorization", auth(token))
        .send({ company: "Beta" });
      expect(updated.status).toBe(200);
      expect(updated.body.data.company).toBe("Beta");

      const removed = await request(app)
        .delete(`/api/alumni/${id}`)
        .set("Authorization", auth(token));
      expect(removed.status).toBe(200);
      expect(
        (await request(app).get("/api/alumni").query({ batch: 2024 })).body.data,
      ).toHaveLength(0);
    });

    it("append upserts by batch and linkedin url", async () => {
      const token = await superToken();
      const first = await request(app)
        .post("/api/alumni/import")
        .set("Authorization", auth(token))
        .send({
          mode: "append",
          items: [
            {
              name: "Alice",
              batch: 2024,
              linkedin_url: "https://www.linkedin.com/in/alice",
            },
            { name: "Bob", batch: 2024 },
          ],
        });
      expect(first.body).toMatchObject({ created: 2, updated: 0, deleted: 0 });

      const second = await request(app)
        .post("/api/alumni/import")
        .set("Authorization", auth(token))
        .send({
          mode: "append",
          items: [
            {
              name: "Alice Updated",
              company: "Beta",
              batch: 2024,
              linkedin_url: "https://www.linkedin.com/in/alice",
            },
            { name: "Bob", batch: 2024 },
          ],
        });
      expect(second.body).toMatchObject({ created: 0, updated: 2, deleted: 0 });

      const listed = await request(app)
        .get("/api/alumni")
        .query({ batch: 2024 });
      expect(listed.body.data).toHaveLength(2);
      const alice = (listed.body.data as AlumniRow[]).find(
        (row) => row.linkedin_url != null,
      );
      expect(alice?.company).toBe("Beta");
    });

    it("single-batch import backfills the payload batch", async () => {
      const token = await superToken();
      const res = await request(app)
        .post("/api/alumni/import")
        .set("Authorization", auth(token))
        .send({ mode: "append", batch: 2022, items: [{ name: "Carol" }] });
      expect(res.status).toBe(200);
      expect(
        (await request(app).get("/api/alumni").query({ batch: 2022 })).body
          .data[0].name,
      ).toBe("Carol");
    });

    it("rejects rows with no batch at all", async () => {
      const token = await superToken();
      const res = await request(app)
        .post("/api/alumni/import")
        .set("Authorization", auth(token))
        .send({ mode: "append", items: [{ name: "Nobody" }] });
      expect(res.status).toBe(400);
    });

    it("replace removes only the batches present in the import", async () => {
      const token = await superToken();
      await createAlum(token, { name: "Old2020", batch: 2020 });
      await createAlum(token, { name: "Old2024", batch: 2024 });

      const res = await request(app)
        .post("/api/alumni/import")
        .set("Authorization", auth(token))
        .send({ mode: "replace", items: [{ name: "New2024", batch: 2024 }] });
      expect(res.body).toMatchObject({ created: 1, deleted: 1 });

      expect(
        (await request(app).get("/api/alumni").query({ batch: 2020 })).body.data
          .map((row: AlumniRow) => row.name),
      ).toEqual(["Old2020"]);
      expect(
        (await request(app).get("/api/alumni").query({ batch: 2024 })).body.data
          .map((row: AlumniRow) => row.name),
      ).toEqual(["New2024"]);
    });
  });
});

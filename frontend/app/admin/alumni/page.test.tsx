import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import type { AdminUser, Alumni } from "@/lib/api";
import { alumniApi } from "@/lib/api";
import AlumniAdminPage from "./page";

const admin = vi.hoisted(() => ({
  user: {
    _id: "u1",
    username: "root",
    email: "root@example.com",
    role: "super_admin",
    status: "approved",
    createdAt: "",
    updatedAt: "",
  } satisfies AdminUser,
}));

vi.mock("@/components/admin/AuthGuard", () => ({
  AuthGuard: ({ children }: { children: (user: AdminUser) => ReactNode }) =>
    children(admin.user),
}));

vi.mock("@/components/admin/AdminSidebar", () => ({
  AdminSidebar: () => <aside>Sidebar</aside>,
}));

const rows: Alumni[] = [
  {
    id: "1",
    name: "Alice",
    company: "Acme",
    linkedin_url: "https://in/alice",
    batch: 2020,
  },
  { id: "2", name: "Bob", company: null, linkedin_url: null, batch: 2020 },
];

function listResult(data: Alumni[] = rows) {
  return {
    success: true as const,
    data,
    batch: 2020,
    batches: [2020, 2019],
  };
}

beforeEach(() => {
  vi.spyOn(alumniApi, "list").mockResolvedValue(listResult());
  vi.spyOn(alumniApi, "create").mockResolvedValue({
    success: true,
    data: rows[0]!,
  });
  vi.spyOn(alumniApi, "update").mockResolvedValue({
    success: true,
    data: rows[0]!,
  });
  vi.spyOn(alumniApi, "remove").mockResolvedValue({
    success: true,
    message: "deleted",
  });
  vi.spyOn(alumniApi, "importBulk").mockResolvedValue({
    success: true,
    created: 2,
    updated: 0,
    deleted: 0,
  });
  vi.spyOn(window, "alert").mockImplementation(() => {});
});

async function renderPage() {
  render(<AlumniAdminPage />);
  await screen.findByText("Alice");
}

describe("AlumniAdminPage", () => {
  it("renders the alumni table after loading", async () => {
    await renderPage();

    expect(
      screen.getByRole("columnheader", { name: "Name" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Company" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /profile/i }),
    ).toHaveAttribute("href", "https://in/alice");
  });

  it("shows the empty state when a batch has no alumni", async () => {
    vi.spyOn(alumniApi, "list").mockResolvedValue(listResult([]));

    render(<AlumniAdminPage />);

    expect(
      await screen.findByText("No alumni in this batch yet."),
    ).toBeInTheDocument();
  });

  it("shows the API error message when loading fails", async () => {
    vi.spyOn(alumniApi, "list").mockRejectedValue(new Error("Network down"));

    render(<AlumniAdminPage />);

    expect(await screen.findByText("Network down")).toBeInTheDocument();
  });

  it("filters the table by name and company", async () => {
    const user = userEvent.setup();
    await renderPage();

    const search = screen.getByRole("searchbox");

    await user.type(search, "bob");
    expect(screen.queryByText("Alice")).toBeNull();
    expect(screen.getByText("Bob")).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "zzz");
    expect(
      screen.getByText("No matches for your search."),
    ).toBeInTheDocument();
  });

  it("reloads when a different batch is selected", async () => {
    const user = userEvent.setup();
    await renderPage();
    const list = vi.mocked(alumniApi.list);

    await user.selectOptions(screen.getByRole("combobox"), "2019");

    expect(list).toHaveBeenCalledWith({ batch: 2019 });
  });

  it("creates an alumnus from the add modal", async () => {
    const user = userEvent.setup();
    await renderPage();

    await user.click(screen.getByRole("button", { name: "Add Alumni" }));
    expect(
      screen.getByRole("heading", { name: "Add Alumni" }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText("Name"), "Carol");
    await user.type(screen.getByLabelText("Company (optional)"), "Initech");

    const submit = screen
      .getAllByRole("button", { name: "Add Alumni" })
      .at(-1)!;
    await user.click(submit);

    await waitFor(() =>
      expect(alumniApi.create).toHaveBeenCalledWith({
        name: "Carol",
        company: "Initech",
        linkedin_url: null,
        batch: 2020,
      }),
    );
  });

  it("rejects a batch below the minimum in the add modal", async () => {
    const user = userEvent.setup();
    await renderPage();

    await user.click(screen.getByRole("button", { name: "Add Alumni" }));
    await user.type(screen.getByLabelText("Name"), "Carol");
    const batch = screen.getByLabelText("Batch (passing-out year)");
    await user.clear(batch);
    await user.type(batch, "1999");

    fireEvent.submit(screen.getByLabelText("Name").closest("form")!);

    expect(
      await screen.findByText("Batch must be 2004 or later."),
    ).toBeInTheDocument();
    expect(alumniApi.create).not.toHaveBeenCalled();
  });

  it("updates an alumnus from the edit modal", async () => {
    const user = userEvent.setup();
    await renderPage();

    await user.click(screen.getAllByTitle("Edit")[0]!);
    expect(
      screen.getByRole("heading", { name: "Edit Alumni" }),
    ).toBeInTheDocument();

    const name = screen.getByLabelText("Name");
    expect(name).toHaveValue("Alice");
    await user.clear(name);
    await user.type(name, "Alicia");
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(alumniApi.update).toHaveBeenCalledWith("1", {
        name: "Alicia",
        company: "Acme",
        linkedin_url: "https://in/alice",
        batch: 2020,
      }),
    );
  });

  it("deletes an alumnus after confirmation", async () => {
    const user = userEvent.setup();
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await renderPage();

    await user.click(screen.getAllByTitle("Delete")[0]!);

    await waitFor(() =>
      expect(alumniApi.remove).toHaveBeenCalledWith("1"),
    );
  });

  it("does not delete when confirmation is cancelled", async () => {
    const user = userEvent.setup();
    vi.spyOn(window, "confirm").mockReturnValue(false);
    await renderPage();

    await user.click(screen.getAllByTitle("Delete")[0]!);

    expect(alumniApi.remove).not.toHaveBeenCalled();
  });

  it("imports a multi-batch CSV", async () => {
    const user = userEvent.setup();
    await renderPage();

    await user.click(screen.getByRole("button", { name: "Import CSV" }));
    expect(
      screen.getByRole("heading", { name: "Import Alumni CSV" }),
    ).toBeInTheDocument();

    const csv = [
      "name,company,linkedin_url,batch",
      "Carol,Initech,,2020",
      "Bob,,https://linkedin.com/in/bob,2019",
    ].join("\n");
    await user.upload(
      screen.getByLabelText("CSV file"),
      new File([csv], "alumni.csv", { type: "text/csv" }),
    );

    expect(await screen.findByText(/2 valid rows/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Import" }));

    await waitFor(() =>
      expect(alumniApi.importBulk).toHaveBeenCalledWith({
        items: [
          {
            name: "Carol",
            company: "Initech",
            linkedin_url: null,
            batch: 2020,
          },
          {
            name: "Bob",
            company: null,
            linkedin_url: "https://linkedin.com/in/bob",
            batch: 2019,
          },
        ],
        mode: "append",
      }),
    );
    expect(window.alert).toHaveBeenCalledWith(
      "Import complete: 2 created, 0 updated, 0 deleted.",
    );
  });
});

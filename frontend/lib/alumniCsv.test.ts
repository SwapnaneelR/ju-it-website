import { describe, expect, it } from "vitest";
import { parseAlumniCsv } from "./alumniCsv";
import { MAX_ALUMNI_IMPORT_ROWS, MIN_ALUMNI_BATCH } from "@/config/alumni";

describe("parseAlumniCsv (multi mode)", () => {
  it("parses valid rows and sorts unique batches descending", () => {
    const csv = [
      "name,company,linkedin_url,batch",
      "Alice,Acme,https://linkedin.com/in/alice,2020",
      "Bob,,,2019",
      "Carol,Globex,,2020",
    ].join("\n");

    const result = parseAlumniCsv(csv, { mode: "multi" });

    expect(result.errors).toEqual([]);
    expect(result.batches).toEqual([2020, 2019]);
    expect(result.rows).toEqual([
      {
        name: "Alice",
        company: "Acme",
        linkedin_url: "https://linkedin.com/in/alice",
        batch: 2020,
      },
      { name: "Bob", company: null, linkedin_url: null, batch: 2019 },
      { name: "Carol", company: "Globex", linkedin_url: null, batch: 2020 },
    ]);
  });

  it("accepts a 'linkedin' header alias", () => {
    const result = parseAlumniCsv(
      "name,batch,linkedin\nAlice,2020,https://linkedin.com/in/alice",
      { mode: "multi" },
    );

    expect(result.errors).toEqual([]);
    expect(result.rows[0]?.linkedin_url).toBe(
      "https://linkedin.com/in/alice",
    );
  });

  it("strips a UTF-8 BOM and handles quoted fields", () => {
    const csv =
      '\uFEFFname,company,batch\n"Doe, Jane","Acme, Inc.",2020\n"He said ""hi""",,2021';

    const result = parseAlumniCsv(csv, { mode: "multi" });

    expect(result.errors).toEqual([]);
    expect(result.rows[0]?.name).toBe("Doe, Jane");
    expect(result.rows[0]?.company).toBe("Acme, Inc.");
    expect(result.rows[1]?.name).toBe('He said "hi"');
  });

  it("reports a missing name column", () => {
    const result = parseAlumniCsv("company,batch\nAcme,2020", {
      mode: "multi",
    });

    expect(result.rows).toEqual([]);
    expect(result.errors).toContain('Missing required "name" column.');
  });

  it("reports a missing batch column", () => {
    const result = parseAlumniCsv("name,company\nAlice,Acme", {
      mode: "multi",
    });

    expect(result.rows).toEqual([]);
    expect(result.errors).toContain('Missing required "batch" column.');
  });

  it("reports an empty file", () => {
    const result = parseAlumniCsv("", { mode: "multi" });

    expect(result).toEqual({
      rows: [],
      errors: ["The CSV file is empty."],
      batches: [],
    });
  });

  it("reports a header with no data rows", () => {
    const result = parseAlumniCsv("name,batch\n", { mode: "multi" });

    expect(result.rows).toEqual([]);
    expect(result.errors).toContain("The CSV has no data rows.");
  });

  it("skips rows with a missing name", () => {
    const result = parseAlumniCsv("name,batch\n,2020\nAlice,2020", {
      mode: "multi",
    });

    expect(result.rows).toHaveLength(1);
    expect(result.errors).toContain("Row 2: name is required.");
  });

  it("rejects a batch earlier than the minimum", () => {
    const result = parseAlumniCsv(
      `name,batch\nAlice,${MIN_ALUMNI_BATCH - 1}`,
      { mode: "multi" },
    );

    expect(result.rows).toEqual([]);
    expect(result.errors).toContain(
      `Row 2: batch must be ${MIN_ALUMNI_BATCH} or later.`,
    );
  });

  it("reports a blank batch", () => {
    const result = parseAlumniCsv("name,batch\nAlice,", { mode: "multi" });

    expect(result.rows).toEqual([]);
    expect(result.errors).toContain("Row 2: batch is required.");
  });

  it("keeps the row but nulls an invalid LinkedIn URL", () => {
    const result = parseAlumniCsv(
      "name,batch,linkedin_url\nAlice,2020,notaurl",
      { mode: "multi" },
    );

    expect(result.rows).toHaveLength(1);
    expect(result.rows[0]?.linkedin_url).toBeNull();
    expect(result.errors).toContain(
      "Row 2: linkedin url is not a valid URL.",
    );
  });

  it("rejects files above the row limit", () => {
    const csv = [
      "name,batch",
      ...Array.from(
        { length: MAX_ALUMNI_IMPORT_ROWS + 1 },
        (_, index) => `Alum ${index},2020`,
      ),
    ].join("\n");

    const result = parseAlumniCsv(csv, { mode: "multi" });

    expect(result.rows).toEqual([]);
    expect(result.errors).toContain(
      `Too many rows (max ${MAX_ALUMNI_IMPORT_ROWS}).`,
    );
  });

  it("accepts exactly the row limit", () => {
    const csv = [
      "name,batch",
      ...Array.from(
        { length: MAX_ALUMNI_IMPORT_ROWS },
        (_, index) => `Alum ${index},2020`,
      ),
    ].join("\n");

    const result = parseAlumniCsv(csv, { mode: "multi" });

    expect(result.errors).toEqual([]);
    expect(result.rows).toHaveLength(MAX_ALUMNI_IMPORT_ROWS);
  });
});

describe("parseAlumniCsv (single mode)", () => {
  it("applies the supplied batch to every row without a batch column", () => {
    const result = parseAlumniCsv(
      "name,company\nAlice,Acme\nBob,Globex",
      { mode: "single", batch: 2021 },
    );

    expect(result.errors).toEqual([]);
    expect(result.batches).toEqual([2021]);
    expect(result.rows.map((row) => row.batch)).toEqual([2021, 2021]);
  });

  it("ignores a batch column and uses the supplied batch", () => {
    const result = parseAlumniCsv("name,batch\nAlice,1999", {
      mode: "single",
      batch: 2020,
    });

    expect(result.errors).toEqual([]);
    expect(result.rows[0]?.batch).toBe(2020);
  });

  it("rejects a supplied batch earlier than the minimum", () => {
    const result = parseAlumniCsv("name\nAlice", {
      mode: "single",
      batch: MIN_ALUMNI_BATCH - 1,
    });

    expect(result.rows).toEqual([]);
    expect(result.errors).toContain(
      `Batch must be ${MIN_ALUMNI_BATCH} or later.`,
    );
  });
});

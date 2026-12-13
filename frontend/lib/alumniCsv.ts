import { MAX_ALUMNI_IMPORT_ROWS, MIN_ALUMNI_BATCH } from "@/config/alumni";

export const MAX_IMPORT_ROWS = MAX_ALUMNI_IMPORT_ROWS;

export interface ParsedAlumniRow {
  name: string;
  company: string | null;
  linkedin_url: string | null;
  batch: number;
}

export interface CsvParseResult {
  rows: ParsedAlumniRow[];
  errors: string[];
  batches: number[];
}

export type AlumniCsvOptions =
  | { mode: "multi" }
  | { mode: "single"; batch: number };

function parseCsvMatrix(text: string): string[][] {
  const input = text.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];

    if (inQuotes) {
      if (char === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((cells) => cells.some((cell) => cell.trim() !== ""));
}

function parseLinkedin(
  value: string,
  rowNumber: number,
  errors: string[],
): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("bad protocol");
    }
    return trimmed;
  } catch {
    errors.push(`Row ${rowNumber}: linkedin url is not a valid URL.`);
    return null;
  }
}

function parseBatch(
  value: string,
  rowNumber: number,
  errors: string[],
): number | null {
  const trimmed = value.trim();
  if (!trimmed) {
    errors.push(`Row ${rowNumber}: batch is required.`);
    return null;
  }
  const batch = Number(trimmed);
  if (!Number.isInteger(batch) || batch < MIN_ALUMNI_BATCH) {
    errors.push(`Row ${rowNumber}: batch must be ${MIN_ALUMNI_BATCH} or later.`);
    return null;
  }
  return batch;
}

export function parseAlumniCsv(
  text: string,
  options: AlumniCsvOptions,
): CsvParseResult {
  const matrix = parseCsvMatrix(text);
  const errors: string[] = [];

  if (matrix.length === 0) {
    return { rows: [], errors: ["The CSV file is empty."], batches: [] };
  }

  const header = matrix[0].map((cell) => cell.trim().toLowerCase());
  const indexOf = (name: string) => header.indexOf(name);

  const nameIndex = indexOf("name");
  const companyIndex = indexOf("company");
  const linkedinIndex =
    indexOf("linkedin_url") !== -1 ? indexOf("linkedin_url") : indexOf("linkedin");
  const batchIndex = indexOf("batch");

  if (nameIndex === -1) {
    errors.push('Missing required "name" column.');
  }
  if (options.mode === "multi" && batchIndex === -1) {
    errors.push('Missing required "batch" column.');
  }
  if (options.mode === "single" && options.batch < MIN_ALUMNI_BATCH) {
    errors.push(`Batch must be ${MIN_ALUMNI_BATCH} or later.`);
  }

  if (errors.length > 0) {
    return { rows: [], errors, batches: [] };
  }

  const dataRows = matrix.slice(1);
  if (dataRows.length === 0) {
    return { rows: [], errors: ["The CSV has no data rows."], batches: [] };
  }
  if (dataRows.length > MAX_IMPORT_ROWS) {
    return {
      rows: [],
      errors: [`Too many rows (max ${MAX_IMPORT_ROWS}).`],
      batches: [],
    };
  }

  const rows: ParsedAlumniRow[] = [];

  dataRows.forEach((cells, offset) => {
    const rowNumber = offset + 2;
    const name = (cells[nameIndex] ?? "").trim();
    if (!name) {
      errors.push(`Row ${rowNumber}: name is required.`);
      return;
    }

    const company = companyIndex === -1 ? "" : (cells[companyIndex] ?? "").trim();
    const linkedinRaw =
      linkedinIndex === -1 ? "" : (cells[linkedinIndex] ?? "");
    const linkedin_url = parseLinkedin(linkedinRaw, rowNumber, errors);

    let batch: number | null;
    if (options.mode === "single") {
      batch = options.batch;
    } else {
      batch =
        batchIndex === -1
          ? null
          : parseBatch(cells[batchIndex] ?? "", rowNumber, errors);
    }

    if (batch == null) return;

    rows.push({
      name,
      company: company || null,
      linkedin_url,
      batch,
    });
  });

  const batches = [...new Set(rows.map((row) => row.batch))].sort(
    (a, b) => b - a,
  );

  return { rows, errors, batches };
}

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InternshipBatchSection } from "./InternshipBatchSection";

describe("InternshipBatchSection", () => {
  it("renders student names, companies, and student count for a batch", () => {
    render(
      <InternshipBatchSection
        batch={{
          batch: "2026",
          label: "Batch of 2026",
          records: [
            { studentName: "Aarav Chatterjee", company: "Google" },
            { studentName: "Ananya Sen", company: "Microsoft" },
          ],
        }}
      />,
    );

    expect(screen.getByRole("heading", { name: "Batch of 2026" })).toBeInTheDocument();
    expect(screen.getByText("2 Students")).toBeInTheDocument();
    expect(screen.getByText("Aarav Chatterjee")).toBeInTheDocument();
    expect(screen.getByText("Google")).toBeInTheDocument();
    expect(screen.getByText("Ananya Sen")).toBeInTheDocument();
    expect(screen.getByText("Microsoft")).toBeInTheDocument();
  });
});

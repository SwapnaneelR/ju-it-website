import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { InternshipsExplorer } from "./InternshipsExplorer";

const batches = [
  {
    batch: "2026",
    label: "Batch of 2026",
    records: [{ studentName: "Aarav Chatterjee", company: "Google" }],
  },
  {
    batch: "2025",
    label: "Batch of 2025",
    records: [{ studentName: "Abhishek Dutta", company: "Microsoft" }],
  },
];

describe("InternshipsExplorer", () => {
  it("shows only the first batch initially and switches batches via the dropdown", async () => {
    const user = userEvent.setup();
    render(<InternshipsExplorer batches={batches} />);

    expect(screen.getByRole("heading", { name: "Batch of 2026" })).toBeInTheDocument();
    expect(screen.getByText("Aarav Chatterjee")).toBeInTheDocument();
    expect(screen.queryByText("Abhishek Dutta")).not.toBeInTheDocument();

    const select = screen.getByLabelText("Select Batch");
    await user.selectOptions(select, "2025");

    expect(screen.getByRole("heading", { name: "Batch of 2025" })).toBeInTheDocument();
    expect(screen.getByText("Abhishek Dutta")).toBeInTheDocument();
    expect(screen.queryByText("Aarav Chatterjee")).not.toBeInTheDocument();
  });
});

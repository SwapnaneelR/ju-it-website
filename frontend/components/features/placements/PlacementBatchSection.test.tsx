import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PlacementBatchSection } from "./PlacementBatchSection";

describe("PlacementBatchSection", () => {
  it("renders all seven placement metrics for a batch", () => {
    render(
      <PlacementBatchSection
        batch={{
          batch: "2026",
          label: "Batch of 2026",
          averagePackage: "15.2 LPA",
          highestPackage: "52.0 LPA",
          totalStudents: 82,
          placedPercentage: "93.9%",
          higherStudiesCount: 5,
          largestRecruiter: "Wells Fargo",
          largestRecruiterCount: 2,
          offersAbove10Lpa: 58,
        }}
      />,
    );

    expect(screen.getByRole("heading", { name: "Batch of 2026" })).toBeInTheDocument();
    expect(screen.getByText("15.2 LPA")).toBeInTheDocument();
    expect(screen.getByText("52.0 LPA")).toBeInTheDocument();
    expect(screen.getByText("82")).toBeInTheDocument();
    expect(screen.getByText("93.9%")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("Wells Fargo")).toBeInTheDocument();
    expect(screen.getByText("58")).toBeInTheDocument();
  });
});

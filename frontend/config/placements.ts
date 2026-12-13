/**
 * Sample/placeholder batch-wise placement statistics for the JU IT department.
 * Replace these records with verified official placement data before publishing.
 */
export interface PlacementBatch {
  batch: string;
  label: string;
  averagePackage: string;
  highestPackage: string;
  totalStudents: number;
  placedPercentage: string;
  higherStudiesCount: number;
  largestRecruiter: string;
  offersAbove10Lpa: number;
}

export const PLACEMENT_BATCHES: readonly PlacementBatch[] = [
  {
    batch: "2026",
    label: "Batch of 2026",
    averagePackage: "15.2 LPA",
    highestPackage: "52.0 LPA",
    totalStudents: 82,
    placedPercentage: "93.9%",
    higherStudiesCount: 5,
    largestRecruiter: "Wells Fargo",
    offersAbove10Lpa: 58,
  },
  {
    batch: "2025",
    label: "Batch of 2025",
    averagePackage: "14.4 LPA",
    highestPackage: "48.5 LPA",
    totalStudents: 78,
    placedPercentage: "92.3%",
    higherStudiesCount: 6,
    largestRecruiter: "Amazon",
    offersAbove10Lpa: 52,
  },
  {
    batch: "2024",
    label: "Batch of 2024",
    averagePackage: "13.6 LPA",
    highestPackage: "45.0 LPA",
    totalStudents: 76,
    placedPercentage: "90.8%",
    higherStudiesCount: 7,
    largestRecruiter: "Samsung",
    offersAbove10Lpa: 47,
  },
];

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
  largestRecruiterCount: number;
  offersAbove10Lpa: number;
}

export const PLACEMENT_BATCHES: readonly PlacementBatch[] = [
  {
    batch: "2024",
    label: "Batch of 2024",
    averagePackage: "17.03 LPA",
    highestPackage: "1.4 CrPA",
    totalStudents: 83,
    placedPercentage: "78.31%",
    higherStudiesCount: 2,
    largestRecruiter: "Amazon",
    largestRecruiterCount: 11,
    offersAbove10Lpa: 50,
  },
  {
    batch: "2023",
    label: "Batch of 2023",
    averagePackage: "22.34 LPA",
    highestPackage: "57.0 LPA",
    totalStudents: 94,
    placedPercentage: "85.1%",
    higherStudiesCount: 6,
    largestRecruiter: "Amazon and Wells Fargo",
    largestRecruiterCount: 11,
    offersAbove10Lpa: 75,
  },
];

/**
 * Sample/placeholder batch-wise internship records for the JU IT department.
 * Replace these records with verified official internship data before publishing.
 */
export interface InternshipRecord {
  studentName: string;
  company: string;
}

export interface InternshipBatch {
  batch: string;
  label: string;
  records: readonly InternshipRecord[];
}

export const INTERNSHIP_BATCHES: readonly InternshipBatch[] = [
  {
    batch: "2026",
    label: "Batch of 2026",
    records: [
      { studentName: "Aarav Chatterjee", company: "Google" },
      { studentName: "Ananya Sen", company: "Microsoft" },
      { studentName: "Debjit Roy", company: "Amazon" },
      { studentName: "Ishita Banerjee", company: "Goldman Sachs" },
      { studentName: "Koustav Das", company: "Atlassian" },
      { studentName: "Meghna Ghosh", company: "Google" },
      { studentName: "Pratik Mukherjee", company: "Texas Instruments" },
      { studentName: "Riya Chakraborty", company: "Wells Fargo" },
      { studentName: "Sagnik Bose", company: "Deutsche Bank" },
      { studentName: "Soumyadeep Paul", company: "Visa" },
    ],
  },
  {
    batch: "2025",
    label: "Batch of 2025",
    records: [
      { studentName: "Abhishek Dutta", company: "Microsoft" },
      { studentName: "Arpita Mondal", company: "Amazon" },
      { studentName: "Bishal Sarkar", company: "Adobe" },
      { studentName: "Diya Karmakar", company: "JPMorgan Chase" },
      { studentName: "Kaushik Saha", company: "Google" },
      { studentName: "Nandini Dey", company: "Salesforce" },
      { studentName: "Rohan Bhattacharya", company: "Cisco" },
      { studentName: "Shreya Mitra", company: "SAP Labs" },
    ],
  },
  {
    batch: "2024",
    label: "Batch of 2024",
    records: [
      { studentName: "Anirban Pal", company: "Amazon" },
      { studentName: "Moumita Biswas", company: "Goldman Sachs" },
      { studentName: "Pritam Halder", company: "Google" },
      { studentName: "Sayantan Guha", company: "Samsung R&D" },
      { studentName: "Sneha Kar", company: "Morgan Stanley" },
      { studentName: "Subhamay Nath", company: "Qualcomm" },
    ],
  },
];

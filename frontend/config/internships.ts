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
    batch: "2027",
    label: "Batch of 2027",
    records: [
      { studentName: "Sayan Dutta", company: "Google" },
      { studentName: "Somnath Chatarraj", company: "Google" },
      { studentName: "Srijani Roy", company: "Google" },
      { studentName: "Daniyal Anis", company: "DE Shaw and Co" },
      { studentName: "Anay Saha", company: "Sprinklr" },
      { studentName: "Ankit Kundu", company: "Sprinklr" },
      { studentName: "Sayantan Biswas", company: "Sprinklr" },
      { studentName: "MD Touseef Alam", company: "JP Morgan" },
      { studentName: "Vidhi Mantry", company: "JP Morgan" },
      { studentName: "Rahul Pandey", company: "Wells Fargo" },
      { studentName: "Neelim Goswami", company: "Wells Fargo" },
      { studentName: "Afham Shakeel", company: "Wells Fargo" },
      { studentName: "Anuska Nath", company: "Wells Fargo" },
      { studentName: "Prama Ray", company: "Wells Fargo" },
      { studentName: "Rishika Sur", company: "PwC" },
      { studentName: "Soham Chakraborty", company: "Visa" },
      { studentName: "Shoaib Mohammad", company: "HSBC" },
      { studentName: "Swarnendu Banerjee", company: "Paypal" },
      { studentName: "Tushar Kanti Singha", company: "TCS" },
      { studentName: "Arnob Bhakta", company: "TCS" },
      { studentName: "Sarbo Sarcar", company: "TCS" },
    ],
  },
  {
    batch: "2025",
    label: "Batch of 2025",
    records: [
      { studentName: "Debabrata Mondal", company: "DE Shaw and Co" },
      { studentName: "Ananya Bhowmick", company: "Wells Fargo" },
      { studentName: "Aditya Mayukh Som", company: "Wells Fargo" },
      { studentName: "Soham Dutta", company: "Wells Fargo" },
      { studentName: "Md Shahnawaaz Ansari", company: "Deutsche Bank" },
      { studentName: "Manosrija Nasrin", company: "Deutsche Bank" },
      { studentName: "Roheena Pal", company: "Deutsche Bank" },
      { studentName: "Anurag Kumar Jha", company: "Google" },
      { studentName: "Yash Agarwal", company: "BNY Mellon" },
      { studentName: "Shruti Roy", company: "PwC" },
      { studentName: "Anupam Ghosh", company: "SRIB" },
      { studentName: "Vikash Sangai", company: "SRIB" },
      { studentName: "Abhigyan Roy", company: "SRIB" },
      { studentName: "Spandan Ghatak", company: "SRIB" },
      { studentName: "Bishal Kumar Shaw", company: "Optum" },
      { studentName: "Ayantik Bhaumik", company: "Coinbase" },
      { studentName: "Gautam Agarwal", company: "Intuit" },
      { studentName: "Chintan Jana", company: "Xempla" },
      { studentName: "Sumit Agarwal", company: "Motorola Solutions" },
      { studentName: "MD Atif", company: "Motorola Solutions" },
    ],
  },
  {
    batch: "2024",
    label: "Batch of 2024",
    records: [
      { studentName: "Anirban Pal", company: "Amazon" },
    ],
  },
  {
    batch: "2023",
    label: "Batch of 2023",
    records: [
      { studentName: "Anirban Pal", company: "Amazon" },
    ],
  },
  {
    batch: "2022",
    label: "Batch of 2022",
    records: [
      { studentName: "Anirban Pal", company: "Amazon" },
    ],
  },
  {
    batch: "2021",
    label: "Batch of 2021",
    records: [
      { studentName: "Anirban Pal", company: "Amazon" },
    ],
  },
];

export interface ResearchScholarRow {
  year: string;
  registered: number | null;
  awarded: number | null;
  total: number;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: "journal" | "conference";
  doi?: string;
}

export interface Patent {
  id: string;
  title: string;
  inventors: string;
  patentNumber: string;
  year: number;
  country: string;
  status: "granted" | "published" | "filed";
}

export interface SponsoredProject {
  id: string;
  title: string;
  pi: string;
  agency: string;
  amount: string;
  duration: string;
  status: "ongoing" | "completed";
}

export const RESEARCH_SCHOLARS: readonly ResearchScholarRow[] = [
  { year: "2023–2024", registered: 3,    awarded: 6,    total: 18 },
  { year: "2022–2023", registered: 9,    awarded: 2,    total: 22 },
  { year: "2021–2022", registered: 4,    awarded: null, total: 15 },
  { year: "2020–2021", registered: 2,    awarded: null, total: 19 },
  { year: "2019–2020", registered: 2,    awarded: null, total: 21 },
  { year: "2018–2019", registered: 6,    awarded: 1,    total: 23 },
  { year: "2017–2018", registered: 1,    awarded: null, total: 18 },
];

export const PUBLICATIONS: readonly Publication[] = [
  {
    id: "pub-1",
    title: "Deep Learning-Based Intrusion Detection System for IoT Networks",
    authors: "S. Chakraborty, A. Roy, D. Bhattacharya",
    venue: "IEEE Transactions on Industrial Informatics",
    year: 2024,
    type: "journal",
    doi: "https://doi.org/10.1109/TII.2024.1234567",
  },
  {
    id: "pub-2",
    title: "Federated Learning with Differential Privacy for Healthcare Data",
    authors: "P. Ghosh, R. Mukherjee, S. Sen",
    venue: "Expert Systems with Applications",
    year: 2024,
    type: "journal",
    doi: "https://doi.org/10.1016/j.eswa.2024.123456",
  },
  {
    id: "pub-3",
    title: "Efficient Graph Neural Networks for Knowledge Graph Completion",
    authors: "T. Bose, A. Banerjee, N. Das",
    venue: "ACM International Conference on Information and Knowledge Management (CIKM)",
    year: 2023,
    type: "conference",
  },
  {
    id: "pub-4",
    title: "Sentiment Analysis of Bengali Text Using Transformer Models",
    authors: "M. Mondal, S. Chakraborty, P. Roy",
    venue: "Language Resources and Evaluation",
    year: 2023,
    type: "journal",
    doi: "https://doi.org/10.1007/s10579-023-09642-1",
  },
  {
    id: "pub-5",
    title: "Secure Multi-Party Computation for Privacy-Preserving Machine Learning",
    authors: "D. Ghosh, A. Mukherjee",
    venue: "IEEE Symposium on Security and Privacy (S&P)",
    year: 2023,
    type: "conference",
  },
  {
    id: "pub-6",
    title: "Quantum-Resistant Cryptographic Protocols for Cloud Storage",
    authors: "R. Basu, S. Dey, T. Roy",
    venue: "Journal of Information Security and Applications",
    year: 2022,
    type: "journal",
    doi: "https://doi.org/10.1016/j.jisa.2022.103210",
  },
  {
    id: "pub-7",
    title: "Automated Detection of COVID-19 from Chest X-Ray Images",
    authors: "A. Saha, B. Pal, C. Datta",
    venue: "Computers in Biology and Medicine",
    year: 2022,
    type: "journal",
    doi: "https://doi.org/10.1016/j.compbiomed.2022.105700",
  },
  {
    id: "pub-8",
    title: "Energy-Efficient Routing in Wireless Sensor Networks Using Reinforcement Learning",
    authors: "K. Biswas, L. Sarkar, M. Chatterjee",
    venue: "Ad Hoc Networks",
    year: 2022,
    type: "journal",
  },
];

export const PATENTS: readonly Patent[] = [
  {
    id: "pat-1",
    title: "Method and System for Real-Time Anomaly Detection in Network Traffic Using Federated Learning",
    inventors: "S. Chakraborty, A. Roy",
    patentNumber: "IN 202331045678",
    year: 2023,
    country: "India",
    status: "published",
  },
  {
    id: "pat-2",
    title: "An Intelligent System for Early Detection of Diabetic Retinopathy Using Deep Convolutional Neural Networks",
    inventors: "P. Ghosh, D. Bhattacharya, R. Sen",
    patentNumber: "IN 202231098432",
    year: 2022,
    country: "India",
    status: "granted",
  },
  {
    id: "pat-3",
    title: "Privacy-Preserving Data Aggregation Protocol for Smart Grid Networks",
    inventors: "T. Bose, N. Das",
    patentNumber: "IN 202131067891",
    year: 2021,
    country: "India",
    status: "granted",
  },
  {
    id: "pat-4",
    title: "Blockchain-Based Framework for Secure Academic Certificate Verification",
    inventors: "M. Mondal, A. Banerjee, S. Roy",
    patentNumber: "IN 202331112345",
    year: 2023,
    country: "India",
    status: "filed",
  },
];

export const SPONSORED_PROJECTS: readonly SponsoredProject[] = [
  {
    id: "sp-1",
    title: "Development of AI-Powered Diagnostic Tools for Rural Healthcare Delivery",
    pi: "Prof. S. Chakraborty",
    agency: "Department of Science and Technology (DST), Govt. of India",
    amount: "₹45.6 Lakhs",
    duration: "2022–2025",
    status: "ongoing",
  },
  {
    id: "sp-2",
    title: "Federated Learning Framework for Privacy-Preserving Smart City Applications",
    pi: "Prof. P. Ghosh",
    agency: "Ministry of Electronics and Information Technology (MeitY)",
    amount: "₹38.2 Lakhs",
    duration: "2023–2026",
    status: "ongoing",
  },
  {
    id: "sp-3",
    title: "Quantum Cryptography for Next-Generation Secure Communications",
    pi: "Prof. R. Basu",
    agency: "Defence Research and Development Organisation (DRDO)",
    amount: "₹62.0 Lakhs",
    duration: "2021–2024",
    status: "ongoing",
  },
  {
    id: "sp-4",
    title: "Natural Language Processing for Regional Language Digital Inclusion",
    pi: "Dr. M. Mondal",
    agency: "NASSCOM Foundation",
    amount: "₹18.5 Lakhs",
    duration: "2020–2022",
    status: "completed",
  },
  {
    id: "sp-5",
    title: "Energy-Efficient Computing Architectures for Edge AI",
    pi: "Prof. T. Bose",
    agency: "Science and Engineering Research Board (SERB)",
    amount: "₹29.0 Lakhs",
    duration: "2019–2022",
    status: "completed",
  },
];

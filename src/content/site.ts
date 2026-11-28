import { resolveSiteUrl } from "@/lib/site-url";
export const site = {
  name: "Tam Nguyen",
  fullName: "Duc Tam Nguyen",
  description:
    "Tam Nguyen’s personal portfolio: UIC computer science student, teaching assistant, and aspiring data and machine learning engineer.",
  url: resolveSiteUrl(),
  email: "ductam.nguyen.201005@gmail.com",
  linkedin: "https://www.linkedin.com/in/ductam05/",
  github: "https://github.com/ChiCoTheLaAnh",
  location: "Chicago, IL",
  university: "University of Illinois Chicago",
  education: "Bachelor of Science in Computer Science",
  minor: "Mathematics",
  graduation: "May 2027",
  introduction: {
    interests:
      "My main direction is data engineering. I like the work between an API response and a table I can trust: ingestion, SQL modeling, and making a rerun safe. I also build ML services, where I’m interested in what makes a model practical to serve.",
    opportunities:
      "I’m looking for data engineering internships and early-career roles, with ML engineering as a secondary interest.",
    experience:
      "Two industry internships at Viettel · Teaching assistant for CS 151 & CS 341",
  },
  educationDates: "August 2023 – May 2027",
  coursework: [
    "Applied Statistics & Regression Analysis",
    "Machine Learning",
    "Database Systems",
    "Big Data Mining",
    "Computer Vision",
  ],
  gpa: "3.6/4.0",
  achievement: "Dean’s List",
  targetRoles: [
    "Data Engineer",
    "Machine Learning Engineer",
    "AI Engineer",
    "Data Scientist",
    "Analytics Engineer",
  ],
};
export const capabilities = [
  {
    title: "Languages",
    description: "The foundations I build with.",
    tools: ["Python", "SQL", "TypeScript", "JavaScript"],
  },
  {
    title: "Data engineering",
    description: "From source data to trustworthy tables.",
    tools: [
      "PostgreSQL",
      "dbt",
      "Airflow",
      "ETL/ELT",
      "REST APIs",
      "Data Modeling",
      "Data Quality Testing",
    ],
  },
  {
    title: "Cloud & DevOps",
    description: "Packaging, shipping, and observing systems.",
    tools: [
      "Google Cloud Run",
      "Google Cloud Monitoring",
      "Supabase",
      "Vercel",
      "Docker",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    title: "ML and Analytics",
    description: "Experiments with a path to an application.",
    tools: ["scikit-learn", "XGBoost", "PyTorch", "FastAPI", "pandas"],
  },
];
export const experience = [
  {
    company: "Viettel AI",
    organization: "Viettel Group",
    location: "Hanoi, Vietnam",
    kind: "internship",
    resumeBullets: [
      "Implemented and evaluated face recognition pipelines using ResNet and Vision Transformer (ViT) backbones in Python, benchmarking recognition accuracy and inference latency to assess model performance and deployment trade-offs.",
      "Analyzed external NIST FRTE 1:N identification benchmarks across galleries of up to 1.6 million identities, examining false positive and false negative identification rates (FPIR/FNIR) to evaluate accuracy and scalability.",
      "Contributed to data management advisory documentation for government and defense organizations, covering data architecture, data quality, data modeling, and data security.",
    ],
    role: "AI & Data Management Intern",
    field: "Computer vision and data management",
    dates: "May 2025 – August 2025",
    description:
      "Implemented and evaluated face recognition pipelines using ResNet and Vision Transformer backbones, benchmarking recognition accuracy and inference latency.",
    outcomes: [
      "Contributed to data management advisory documentation for government and defense organizations, covering data architecture, data quality, data modeling, and data security.",
      "Analyzed external NIST FRTE 1:N identification benchmarks with galleries of up to 1.6 million identities.",
      "Examined FPIR/FNIR and deployment trade-offs. The gallery size describes the external benchmark, not an internal system I deployed or evaluated.",
    ],
    homeSummary:
      "I evaluated ResNet and ViT face-recognition pipelines in Python, comparing accuracy and inference latency.",
    highlight: "Face recognition · ResNet & ViT",
    skills: [
      "ResNet",
      "Vision Transformers",
      "Model evaluation",
      "Data management",
    ],
  },
  {
    company: "Viettel High Tech",
    organization: "Viettel Group",
    location: "Hanoi, Vietnam",
    kind: "internship",
    resumeBullets: [
      "Developed customer segmentation and propensity models using Python and SQL on multi-million-row telecom datasets, improving campaign targeting accuracy by 15%.",
      "Built and automated data cleaning, transformation, and feature engineering workflows using Python and SQL, reducing recurring reporting time by 30%.",
      "Conducted exploratory data analysis and data quality checks to identify customer behavior patterns, validate model inputs, and support data-driven marketing decisions.",
    ],
    role: "Data Science Intern",
    field: "Applied data science",
    dates: "May 2024 – August 2024",
    description:
      "Worked with multi-million-row telecom datasets to build customer segmentation and propensity models, and automated recurring Python and SQL workflows.",
    outcomes: [
      "Improved campaign targeting accuracy by 15%.",
      "Reduced recurring reporting time by 30%.",
      "Used exploratory analysis and data-quality checks to validate model inputs and support marketing decisions.",
    ],
    homeSummary:
      "I built segmentation models and automated Python/SQL reporting workflows on multi-million-row telecom data.",
    highlight: "15% better targeting · 30% less reporting time",
    skills: ["Python", "SQL", "Customer segmentation", "Propensity modeling"],
  },
  {
    company: "University of Illinois Chicago",
    organization: "",
    location: "Chicago, IL",
    kind: "teaching",
    resumeBullets: [
      "Supported more than 100 students in discrete mathematics and programming language concepts through office hours, technical instruction, assignment grading, and collaboration with faculty.",
    ],
    role: "Undergraduate Teaching Assistant",
    field: "CS 151 & CS 341",
    dates: "August 2024 – Present",
    description:
      "Supported more than 100 students in discrete mathematics and programming language concepts through office hours, technical instruction, assignment grading, and faculty collaboration across CS 151 and CS 341.",
    outcomes: [],
    homeSummary:
      "I support students in discrete mathematics and programming language concepts through office hours, instruction, and grading.",
    highlight: "100+ students · CS 151 & CS 341",
    skills: [
      "Instruction",
      "Office hours",
      "Grading",
      "Technical communication",
    ],
  },
];

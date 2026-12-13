// All the text on the website lives in this one file.
// To change something on your site, edit the text here and push to GitHub.

export const profile = {
  name: "Avishek Chakraborty",
  title: "CSE Graduate · Data, Databases & Applied AI",
  roleLine: "Research Assistant at IUB · Adjunct Lecturer at Southeast University",
  location: "Dhaka, Bangladesh",
  email: "avishekc1240@gmail.com",
  linkedin: "https://www.linkedin.com/in/avic1240",
  // Add your GitHub profile link here when you have public repos, e.g. "https://github.com/your-username"
  github: "",
  // Set to "/Avishek_Chakraborty_CV.pdf" after putting your CV PDF in the public/ folder
  cvFile: "/Avishek_Chakraborty_CV.pdf",
};

export const summary =
  "CSE graduate ranked 3rd of 128 at AUST (CGPA 3.859, Dean's List) with strong foundations in SQL, relational databases, Python and data structures. I have taught DBMS, Data Analytics and Data Mining at university level and conduct applied computer vision research with YOLO. I'm eager to apply data, database and AI skills to real business operations, and I'm quick to pick up new tools and workflows.";

export const highlights = [
  { value: "3rd / 128", label: "Class rank, BSc CSE" },
  { value: "3.859", label: "CGPA out of 4.00" },
  { value: "Dean's List", label: "of Honor, AUST" },
];

export const education = [
  {
    degree: "BSc in Computer Science and Engineering",
    school: "Ahsanullah University of Science and Technology (AUST)",
    period: "2020 – 2025",
    detail: "CGPA 3.859 / 4.00",
    honor: "Ranked 3rd among 128 students | Dean's List of Honor",
  },
  {
    degree: "HSC",
    school: "Notre Dame College, Dhaka",
    period: "2019",
    detail: "GPA 5.00 / 5.00",
  },
  {
    degree: "SSC",
    school: "Dhaka Collegiate School, Dhaka",
    period: "2017",
    detail: "GPA 5.00 / 5.00",
  },
];

export const skills = [
  {
    group: "Proficient",
    items: [
      "Python",
      "SQL",
      "Microsoft SQL Server",
      "MySQL",
      "C#",
      "ASP.NET MVC",
      "Relational database design",
      "scikit-learn",
      "PyTorch",
      "YOLO",
    ],
  },
  {
    group: "Familiar / currently learning",
    items: [
      "Microsoft Fabric",
      "Power BI",
      "Power Automate",
      "ETL / ELT",
      "Data warehousing (star / snowflake schemas)",
    ],
  },
  {
    group: "Tools",
    items: ["Git", "Linux", "Jupyter", "VS Code", "Visual Studio"],
  },
];

export const experience = [
  {
    role: "Research Assistant",
    org: "Independent University, Bangladesh (IUB) · Department of CSE",
    period: "08/2026 – Present",
    points: [
      "Building YOLO-based object detection models end to end: dataset collection and annotation, training, evaluation and reporting.",
    ],
  },
  {
    role: "Adjunct Lecturer",
    org: "Southeast University · Department of CSE",
    period: "02/2025 – Present",
    points: [
      "Teach DBMS, Data Analytics, Data Mining and Algorithms.",
      "Design labs and assessments, and explain technical concepts to non-experts.",
    ],
  },
  {
    role: "Adjunct Lecturer",
    org: "Ahsanullah University of Science and Technology · Department of CSE",
    period: "08/2025 – 12/2025",
    points: ["Taught Python Programming and Computer Graphics labs."],
  },
];

export const projects = [
  {
    name: "Homeway Property Platform",
    stack: ["ASP.NET MVC", "C#", "SQL Server"],
    description:
      "Full-stack business application handling accounts, listings, bookings and payment records with a database-first design.",
  },
  {
    name: "Healthcare Management System",
    stack: ["Java", "SQL Server"],
    description:
      "Desktop records-management application connecting a UI to a relational database.",
  },
  {
    name: "ML / NLP Research Projects",
    stack: ["Machine learning", "NLP", "LLMs"],
    description:
      "Bengali toxic comment classification, network traffic anomaly detection (supervised vs unsupervised), and LLM-based Bengali science MCQ answering.",
  },
];

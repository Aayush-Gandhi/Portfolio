export const site = {
  name: "Aayush Gandhi",
  tagline: "MS in Computer Science · Frontend & full-stack engineer",
  email: "Gandhiaayush21@gmail.com",
  phone: "+1 551-376-9480",
  linkedin: "https://linkedin.com/in/aayushgandhii",
  github: "https://github.com/Aayush-Gandhi",
  quadrabytes: "https://quadrabytes.vercel.app/",
  publication: "https://www.informaticsjournals.co.in/index.php/jnr/article/view/48515",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#leadership", label: "Leadership" },
  { href: "#contact", label: "Contact" },
] as const;

export const experience = [
  {
    company: "Spigot",
    role: "React.js Developer (Full-time)",
    period: "Jan 2024 – Jun 2024",
    location: "Ahmedabad, India",
    highlight: "Only intern offered full-time before internship ended.",
    bullets: [
      "Built the company's full-stack HRMS from wireframes as a portfolio piece, working independently with core HR modules and dummy JSON data.",
      "Developed with MERN stack (MongoDB, Express, React, Node.js), PostgreSQL, Chart.js for dashboards, and Tailwind CSS.",
      "Delivered responsive, component-based UIs; collaborated with design and contributed to process improvement.",
    ],
  },
  {
    company: "QuadraBytes",
    role: "Co-Founder",
    period: "Nov 2023 – Jun 2024",
    location: null,
    link: "https://quadrabytes.vercel.app/",
    highlight: "Ran in parallel with full-time role at Spigot.",
    bullets: [
      "Co-founded IT services startup offering web development, digital marketing, e-commerce, UI/UX, and IT consulting.",
      "Established drop-service model: client requirement analysis and project execution via part-time freelancers.",
      "Drove lead generation and used data to align offerings with customer needs and market trends.",
    ],
  },
  {
    company: "Glysis Software",
    role: "React.js Intern",
    period: "Feb 2023 – Aug 2023",
    location: "Ahmedabad, India",
    highlight: null,
    bullets: [
      "Turned wireframes into responsive, pixel-accurate React components and integrated backend APIs.",
      "Built data visualization tools and reusable components; ensured cross-browser compatibility.",
      "Improved application performance through profiling and refactoring; collaborated in an agile workflow.",
    ],
  },
] as const;

export const projects = [
  {
    id: "hrms",
    title: "HRMS (Spigot)",
    oneLiner:
      "Full-stack Human Resource Management System built from wireframes as a portfolio piece for Spigot.",
    tech: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "Chart.js", "Tailwind CSS"],
    bullets: [
      "Delivered end-to-end HRMS (employee data, dashboards, reporting) from wireframes as sole developer.",
      "Integrated Chart.js for analytics; used dummy JSON data to demonstrate full workflow.",
      "MERN stack and PostgreSQL for maintainable, scalable structure.",
    ],
    link: null,
    github: null,
  },
  {
    id: "quadrabytes",
    title: "QuadraBytes",
    oneLiner: "Co-founded IT startup—web development, digital marketing, e-commerce, UI/UX. Built company site.",
    tech: ["Web", "UI/UX", "IT consulting"],
    bullets: [
      "Launched and maintained company site to communicate services and attract clients.",
      "Operated drop-service model: requirement analysis, freelancer matching, project delivery.",
      "Ran startup in parallel with full-time development role.",
    ],
    link: "https://quadrabytes.vercel.app/",
    github: null,
  },
  {
    id: "click-table",
    title: "Click Table",
    oneLiner: "Restaurant table reservation web app with dynamic booking by party size and arrival time.",
    tech: ["React", "Node", "Responsive UI"],
    bullets: [
      "Designed and built reservation flow for selecting tables by party size and arrival time.",
      "Responsive, user-friendly interface for discovery and booking.",
    ],
    link: null,
    github: "https://github.com/Aayush-Gandhi",
  },
  {
    id: "helping-hand",
    title: "Helping Hand",
    oneLiner: "Web platform connecting blind students with volunteer writers for exams—search, scheduling, coordination.",
    tech: ["React", "Web"],
    bullets: [
      "Search and scheduling so students find writers by city and request type.",
      "Verification flow for writers to confirm student identity, exam location, and time.",
      "Coordination for exam-day logistics and accountability.",
    ],
    link: null,
    github: "https://github.com/Aayush-Gandhi",
  },
] as const;

export const publication = {
  title:
    "Revolutionizing Natural Product Science with AI: Integrating Diverse Data and Knowledge Graphs",
  journal: "Journal of Natural Remedies",
  year: "2025",
  url: "https://www.informaticsjournals.co.in/index.php/jnr/article/view/48515",
} as const;

export const leadership = [
  "Supervised and managed technical events at TECHEON (Diploma annual technical event), 2019.",
  "Coordinated and handled week-long events at PANACHE (B.E. annual function), 2022.",
  "Managed Placement Cell for all branches (B.E. students), 2019.",
] as const;

export const certifications = [
  "Ethical Hacking – Internshala (2021)",
  "Machine Learning and AI using Python – Knowledge Solutions India with Microsoft Partners (2021)",
] as const;

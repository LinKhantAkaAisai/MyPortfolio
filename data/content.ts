export const site = {
  name: "Lin Khant Min Maung",
  role: "Software Engineer",
  url: "https://example.com", // TODO: replace with your real domain
  email: "linkhantminmaung109@gmail.com",
  location: "Mandalay, Myanmar",
  description:
    "Software Engineer and Computer Science student building scalable applications with clean, maintainable code — from database design to interface.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I'm a Computer Science student at Myanmar Institute of Information Technology, from Mandalay, Myanmar. Since 2023, I've been building real-world applications and teaching programming to over 270 students from different countries through my online academy, Oscord Code Academy.",
    "I specialize in designing, developing, testing, maintaining, and documenting software systems, including analyzing user needs, writing efficient code, debugging issues, collaborating with cross-functional teams, and improving existing applications. I'm currently expanding into NLP and AI to widen my professional skill set.",
  ],
  facts: [
    { label: "Nationality", value: "Myanmar" },
    { label: "Hometown", value: "Mandalay, Myanmar" },
    { label: "Current residence", value: "Yangon, Myanmar" },
    { label: "Focus", value: "Software Engineering , Fullstack Development" },
  ],
};

export const education = [
  {
    period: "May 2022 — Present",
    title: "B.E. in Computer Science and Engineering (Hons)",
    org: "Myanmar Institute of Information Technology (MIIT), Myanmar",
  },
];

export const experience = [
  {
    period: "Oct 2024 — Present",
    title: "Primary Instructor",
    org: "Oscord Code Academy (oscord.io)",
    summary:
      "Leading an online coding academy that has taught over 270 students from various countries, delivering programming education through one-on-one Zoom classes, group sessions, and pre-recorded video lectures.",
    bullets: [
      "Teach full-stack development end to end",
      "Ensure every student completes a real full-stack project by course end",
      "Design and manage assessments — tests, assignments, projects, final exams",
      "Provide personalized guidance and progress tracking per student",
    ],
    highlight:
      "Designed and implemented a complete educational ecosystem supporting flexible enrollment, multi-format learning (live Zoom + video lectures), progress tracking, and assessment management at scale.",
  },
  {
    period: "Nov 2025 — May 2026",
    title: "Software Engineer (Freelance)",
    org: "Ociolink Software Solutions Co., Ltd.",
    summary:
      "Architect and implement technical solutions, optimize system performance, and translate business requirements into scalable, maintainable code. Collaborate across teams to ensure seamless feature delivery while upholding standards for security, stability, and user experience.",
  },
  {
    period: "Dec 2026 — Present",
    title: "Quality Analyst Cum Developer (Intern)",
    org: "Hana Microfinance Limited",
    summary:
      "Feature development, customization, and comprehensive quality assurance (QA) of an Odoo-based enterprise Human Resource Management System (HRMS) and the development of separate internal mini-projects.",
  },
];

export type Project = {
  title: string;
  role: string;
  summary: string;
  bullets: string[];
  tags: string[];
  links: { label: string; href: string }[];
  wide?: boolean;
};

export const projects: Project[] = [
  {
    title: "Oscord.io",
    role: "Learning Management System · Frontend Developer",
    summary:
      "Complete online education platform used by 270+ students across multiple countries — flexible enrollment, video-based learning, live Zoom classes, and a full admin dashboard.",
    bullets: [
      "Flexible enrollment — join anytime, multiple courses",
      "Video streaming with secure access control",
      "Live Zoom class integration",
      "Admin dashboard for courses, students, reviews",
    ],
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    links: [
      { label: "Live Site", href: "https://www.oscord.io" },
      { label: "GitHub", href: "https://github.com/MinSittPaingOo-Oscord/oscord.io-old-version" },
    ],
  },
  {
    title: "Hyde Couture",
    role: "E-Commerce Platform · Fullstack Developer",
    summary:
      "E-commerce site for a local fashion brand supporting real customer orders, variant-based inventory, and admin operations.",
    bullets: [
      "Role-based auth — Admin & Customer",
      "Product catalog with variants and images",
      "Cart, order tracking, status management",
      "Bank transfer payment with slip upload",
    ],
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    links: [
      { label: "Live Site", href: "https://hyde-couture.com" },
      { label: "GitHub", href: "https://github.com/LinKhantAkaAisai/Hyde-Couture_Ecommerce" },
    ],
  },
  {
    title: "CozyGift",
    role: "E-Commerce Platform · Frontend Developer , Backend Developer(Multi-Language Integration)",
    summary:
      "Gift-shop e-commerce site with browsing, search, filtering, multilingual support, and flower suggestion content.",
    bullets: [
      "Homepage design that adapts by month",
      "Filtering by category, price, color",
      "Multilingual (Myanmar ↔ English)",
      "Admin dashboard for orders & products",
    ],
    tags: ["Django", "SQLite3", "JavaScript", "Bootstrap"],
    links: [{ label: "GitHub", href: "https://github.com/LinKhantAkaAisai/Online-Gift-Shop-Ecommerce" }],
  },
  {
    title: "FindME",
    role: "Location Discovery Platform · Frontend & Backend",
    summary:
      "Mobile app for discovering local spots — cafes, salons, cosmetic shops — with the specific details people care about, not just an address.",
    bullets: [
      "Role-based auth — Moderator, Owner, Customer",
      "Map-based shop discovery",
      "Posts, reactions, bookmarking",
      "Owner & moderator dashboards",
    ],
    tags: ["Node.js", "Express", "PostgreSQL", "React Native"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/LinKhantAkaAisai/FindME-Location_Based_Discovery_Platform",
      },
    ],
  },
  {
    title: "Shwe Myanmar",
    role: "Burmese NLP Platform · Segmentation Model & Tokenization",
    summary:
      "Trained NLP models for Burmese, a low-resource language where spaces don't mark word boundaries, connected to a web GUI where anyone can type Burmese text, test the models live, and learn how word segmentation and POS tagging work.",
    bullets: [
      "Trained a Transformer model for word segmentation and fine-tuned mBERT for 15-class POS tagging",
      "Web GUI for testing the models and learning from the results",
      "Color-coded tags with live character, syllable, word and tag counts",
      "FastAPI backend serving the models to a React + TypeScript frontend",
    ],
    tags: ["Python", "PyTorch", "Hugging Face", "FastAPI", "React", "TypeScript"],
    links: [{ label: "GitHub", href: "https://github.com/LinKhantAkaAisai/Shwe-Myanmar-Natural_Language_Processing_Model" }],
    wide: true,
  },
];

export const skills = {
  languages: [
    { name: "Java", icon: "devicon-java-plain" },
    { name: "Python", icon: "devicon-python-plain" },
    { name: "PHP", icon: "devicon-php-plain" },
    { name: "JavaScript", icon: "devicon-javascript-plain" },
    { name: "HTML5", icon: "devicon-html5-plain" },
    { name: "CSS3", icon: "devicon-css3-plain" },
  ],
  stack: [
    { name: "Express.js", icon: "devicon-express-original" },
    { name: "React.js", icon: "devicon-react-original" },
    { name: "React Native", icon: "devicon-react-original" },
    { name: "Node.js", icon: "devicon-nodejs-plain" },
    { name: "MySQL", icon: "devicon-mysql-plain" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
  ],
  working: [
    "Calm, focused problem solving",
    "Vibe coding with AI tools",
    "Project ownership",
    "Business strategy & comms",
    "Curriculum design & teaching",
    "Quick learning & adaptability",
  ],
};

export const contact = [
  { label: "Email", href: "mailto:linkhantminmaung109@gmail.com" },
  { label: "Telegram — @aisai_03", href: "https://t.me/aisai_03" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lin-khant-aka-aisai/" },
  { label: "GitHub", href: "https://github.com/LinKhantAkaAisai" },
];

export const cv = {
  label: "Get my CV",
  href: "/cv/Lin-Khant-Min-Maung-CV.pdf",
  filename: "Lin-Khant-Min-Maung-CV.pdf",
};
/**
 * CENTRALIZED PORTFOLIO DATA & EDITABLE PLACEHOLDERS
 * --------------------------------------------------
 * Update any editable fields below (such as `githubUrl` or the reserved
 * final-year project slot in `projectsData`) as your work evolves.
 */

export const personalProfile = {
  greeting: "COMPUTER APPLICATIONS · KANNUR, INDIA",
  name: "ANVITHA I K",
  displayName: "Anvitha I K",
  heroHeadline: "CREATIVE DEVELOPER",
  heroSubtitle: "FULL STACK DEVELOPMENT | AI/ML ENTHUSIAST",
  heroDescription:
    "3rd Year BCA student building full-stack MERN applications and exploring Artificial Intelligence & Machine Learning — bridging foundational logic with clean, human-centered engineering.",
  currentStatus: "3rd Year BCA Student",
  college: "ITM College of Arts and Science, Mayyil",
  university: "Kannur University",
  educationPeriod: "July 2024 – July 2028",
  location: "Kannur, Kerala, India",
  professionalFocus: "Artificial Intelligence and Machine Learning",
  careerInterest: "Full Stack Development and Software Development",
  profileImage: "/images/anvitha-portrait.jpg",
  profileVideo: "/videos/anvitha-portrait.mp4",
};

export const contactInfo = {
  email: "anvithaik70939@gmail.com",
  emailHref: "mailto:anvithaik70939@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/anvitha-i-k-70a55834a/",
  linkedinHandle: "linkedin.com/in/anvitha-i-k-70a55834a",
  // EDITABLE PLACEHOLDER: Add your GitHub profile URL when ready.
  githubUrl: "",
  githubPlaceholderLabel: "GitHub URL — Add in portfolioData.js",
  location: "Kannur, Kerala, India",
};

export const aboutSection = {
  eyebrow: "01 / ABOUT",
  heading: "FROM MICROSCOPES TO MICROPROCESSORS",
  paragraphs: [
    "From microscopes to microprocessors — I am Anvitha I K, a Computer Applications student at ITM College of Arts and Science, Mayyil (Kannur University), focused on Full Stack Development and Artificial Intelligence & Machine Learning.",
    "After completing Higher Secondary Education in Biology Science, I transitioned into computing and built my programming foundation systematically from C fundamentals through C++ and into Java, while gaining practical web engineering experience during my 120-hour MERN Stack internship at RISS Technologies.",
    "I enjoy turning structured problem-solving into clean, dependable software — and I am actively expanding my capabilities across modern web architecture and foundational AI/ML concepts.",
  ],
  cards: [
    {
      label: "Education",
      title: "BCA (2024 – 2028)",
      detail: "ITM College of Arts & Science, Mayyil · Kannur University",
    },
    {
      label: "Internship",
      title: "MERN Stack Intern (120 Hrs)",
      detail: "RISS Technologies, Kannur · Jun – Jul 2026",
    },
    {
      label: "Core Strengths",
      title: "Problem Solving & Clarity",
      detail: "C, C++, Java progression · Communication · Continuous Learning",
    },
  ],
};

export const techStackItems = [
  { id: "python", name: "Python", category: "Language" },
  { id: "javascript", name: "JavaScript", category: "Language" },
  { id: "java", name: "Java", category: "Language" },
  { id: "c", name: "C", category: "Language" },
  { id: "cpp", name: "C++", category: "Language" },
  { id: "html", name: "HTML5", category: "Frontend" },
  { id: "css", name: "CSS3", category: "Frontend" },
  { id: "react", name: "React.js", category: "Frontend" },
  { id: "tailwind", name: "Tailwind CSS", category: "Styling" },
  { id: "nodejs", name: "Node.js", category: "Backend" },
  { id: "express", name: "Express.js", category: "Backend" },
  { id: "php", name: "PHP", category: "Backend" },
  { id: "mongodb", name: "MongoDB", category: "Database" },
  { id: "mysql", name: "MySQL", category: "Database" },
  { id: "sql", name: "SQL", category: "Database" },
  { id: "git", name: "Git", category: "Workflow" },
  { id: "github", name: "GitHub", category: "Workflow" },
  { id: "vscode", name: "VS Code", category: "Tooling" },
  { id: "postman", name: "Postman", category: "API Testing" },
];

export const executionRoadmap = [
  {
    id: "problem-solving",
    index: "01",
    title: "Problem Solving",
    tag: "Core Discipline",
    description:
      "Decomposing algorithmic and real-world requirements into clean, verifiable logic rooted in C, C++, and Java fundamentals.",
  },
  {
    id: "communication",
    index: "02",
    title: "Communication",
    tag: "Collaboration",
    description:
      "Articulating technical concepts clearly across code reviews, academic teamwork, and structured project documentation.",
  },
  {
    id: "frontend-development",
    index: "03",
    title: "Frontend Development",
    tag: "UI Engineering",
    description:
      "Crafting responsive, accessible interfaces with HTML5, CSS3, Tailwind CSS, JavaScript (ES6+), and component-driven React.",
  },
  {
    id: "backend-development",
    index: "04",
    title: "Backend Development",
    tag: "APIs & Data",
    description:
      "Building RESTful APIs, authentication flows with JWT, and MongoDB/Mongoose data models using Node.js and Express.",
  },
  {
    id: "aiml-learning",
    index: "05",
    title: "AI/ML Learning",
    tag: "Active Exploration",
    description:
      "Studying core Artificial Intelligence and Machine Learning principles to bridge software engineering with intelligent systems.",
  },
  {
    id: "continuous-learning",
    index: "06",
    title: "Continuous Learning",
    tag: "Growth Mindset",
    description:
      "Evolving deliberately from Biology Science into BCA, full-stack MERN development, and modern AI/ML engineering practices.",
  },
];

export const projectsData = [
  {
    id: "project-01",
    number: "01",
    title: "Student Management System",
    stackCategory: "MERN Stack · Full Stack Application",
    status: "Completed",
    isPlaceholderSlot: false,
    description:
      "A full-stack web application built to manage student records end-to-end — featuring user registration, authenticated login access, and complete CRUD operations for adding, viewing, updating, and deleting student profiles.",
    features: [
      "User login & registration workflow",
      "JWT-backed authentication",
      "Add, view, edit & delete student records",
      "MongoDB + Mongoose schema validation",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Mongoose",
      "REST API",
    ],
    screenshots: [
      {
        label: "Records Dashboard",
        src: "/images/sms-dashboard.jpg",
        alt: "Student Management System — Add New Student form and student records table",
      },
      {
        label: "Login Portal",
        src: "/images/sms-login.jpg",
        alt: "Student Management System — Login and user registration screen",
      },
    ],
    githubUrl: "",
    liveDemoUrl: "",
  },
  {
    id: "project-02",
    number: "02",
    title: "Final-Year Project",
    stackCategory: "BCA Final-Year · Reserved Slot",
    status: "Reserved",
    isPlaceholderSlot: true,
    description:
      "This space is intentionally reserved for my upcoming BCA final-year project. Details, screenshots, architecture notes, and repository links will be added once the project is finalized.",
    features: [],
    technologies: [],
    screenshots: [],
    githubUrl: "",
    liveDemoUrl: "",
  },
];

export const educationTimeline = [
  {
    id: "edu-bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "ITM College of Arts and Science, Mayyil",
    affiliation: "Kannur University",
    period: "July 2024 – July 2028",
    status: "3rd Year · Pursuing",
    details:
      "Core coursework in computer science, programming foundations (C, C++, Java), database systems, web technologies, and Artificial Intelligence & Machine Learning.",
  },
  {
    id: "edu-hsc",
    degree: "Higher Secondary Education",
    institution: "Chelora Higher Secondary School",
    affiliation: "Biology Science",
    period: "July 2022 – March 2024",
    status: "Completed",
    details:
      "Completed Higher Secondary studies in Biology Science — building analytical rigor and scientific curiosity prior to transitioning into software and computing.",
  },
];

export const internshipExperience = [
  {
    id: "exp-riss",
    role: "MERN Stack Development Intern",
    company: "RISS Technologies",
    location: "Kannur, Kerala",
    duration: "15 June 2026 – 04 July 2026",
    totalHours: "120 Hours",
    registerNote: "FYUGP Internship Program",
    description:
      "Completed a 120-hour practical MERN Stack internship covering responsive frontend engineering, Node.js/Express REST APIs, MongoDB/Mongoose persistence, and authentication workflows.",
    skillsCovered: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT Auth",
    ],
    certificateImage: "/images/riss-internship-certificate.jpg",
  },
];

export const resumeConfig = {
  pdfUrl: "/Anvitha_IK_Resume_Placeholder.pdf",
  downloadFileName: "Anvitha_IK_Resume.pdf",
  isPlaceholderPdf: true,
};

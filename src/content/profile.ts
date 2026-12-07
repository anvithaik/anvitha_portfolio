/**
 * Single source of truth for every word on the site, the console,
 * the command palette and the résumé. Only verified facts live here:
 * the previous portfolio's data, the Work Buddy repository and GitHub.
 */

export const site = {
  url: "https://anvithaik.vercel.app",
  title: "Anvitha I K — Full-stack developer",
  description:
    "Anvitha I K is a BCA student in Kannur, Kerala, who builds full-stack web applications and is learning artificial intelligence and machine learning. Before code, she studied biology.",
};

export const profile = {
  name: "Anvitha I K",
  firstName: "Anvitha",
  /** Her name in Malayalam. */
  nameMl: "അൻവിത",
  role: "Full-stack developer",
  location: "Kannur, Kerala, India",
  city: "Kannur",
  intro:
    "I build full-stack web applications and I’m learning artificial intelligence and machine learning. Before code, I studied biology.",
  status: "3rd-year BCA student, building Work Buddy",
  /** She is job hunting: said plainly wherever a recruiter might look. */
  seeking: "Open to full-time roles as a full-stack developer.",
  portrait: "/images/portrait.jpg",
  /** The opening statement, read line by line as it rains in. */
  statement: [
    "Before code, I studied biology.",
    "Now I build full-stack web applications, and I’m learning artificial intelligence and machine learning.",
  ],
};

export const contact = {
  email: "ikanvitha@gmail.com",
  github: "https://github.com/anvithaik",
  githubHandle: "github.com/anvithaik",
  linkedin: "https://www.linkedin.com/in/anvithaik",
  linkedinHandle: "linkedin.com/in/anvithaik",
  resume: "/Anvitha_IK_Resume.pdf",
};

export const about = {
  heading: "About",
  paragraphs: [
    "I’m Anvitha, a Computer Applications student at ITM College of Arts and Science, Mayyil, under Kannur University. I work on full-stack web development and I’m studying artificial intelligence and machine learning.",
    "I came to computing from Higher Secondary in Biology Science. I built my programming base one language at a time, from C to C++ to Java, then learned the MERN stack in a 120-hour internship at RISS Technologies.",
    "I like turning a clear piece of reasoning into software that people can depend on. Right now that means Work Buddy, a platform that helps people in Kerala find skilled local workers.",
  ],
  facts: [
    { label: "Studying", value: "BCA, 3rd year", detail: "ITM College of Arts and Science, Mayyil, Kannur University" },
    { label: "Before that", value: "Higher Secondary, Biology Science", detail: "Chelora Higher Secondary School" },
    { label: "Interned", value: "MERN Stack Development", detail: "RISS Technologies, Kannur, 120 hours" },
    { label: "Building", value: "Work Buddy", detail: "Next.js, NestJS, MongoDB and Gemini" },
    { label: "Learning", value: "Artificial intelligence and machine learning", detail: "" },
    { label: "Looking for", value: "A full-time role as a full-stack developer", detail: "" },
    { label: "Based in", value: "Kannur, Kerala", detail: "" },
  ],
};

export type JourneyStage = {
  id: string;
  years: string;
  title: string;
  place: string;
  body: string;
  certificate?: { src: string; alt: string; width: number; height: number };
};

export const journey: JourneyStage[] = [
  {
    id: "biology",
    years: "2022 – 2024",
    title: "Biology Science",
    place: "Chelora Higher Secondary School",
    body: "Higher Secondary in the Biology Science stream. Where the curiosity about how things work began, before it turned to computers.",
  },
  {
    id: "bca",
    years: "2024 – 2027",
    title: "Bachelor of Computer Applications",
    place: "ITM College of Arts and Science, Mayyil, Kannur University",
    body: "Programming from first principles, one language at a time: C, then C++, then Java. Coursework in databases, web technologies and AI/ML.",
  },
  {
    id: "riss",
    years: "Jun – Jul 2026",
    title: "MERN Stack internship",
    place: "RISS Technologies, Kannur",
    body: "A 120-hour practical internship covering responsive front ends, Node.js and Express REST APIs, MongoDB with Mongoose, and authentication workflows.",
    certificate: {
      src: "/images/riss-certificate.jpg",
      alt: "Internship completion certificate from RISS Technologies for Anvitha I K, MERN Stack, 120 hours, 15 June to 4 July 2026",
      width: 738,
      height: 1024,
    },
  },
  {
    id: "work-buddy",
    years: "2026",
    title: "Work Buddy",
    place: "Next.js, NestJS, MongoDB and Gemini",
    body: "A full platform built in phases: verified worker profiles, bookings, real-time chat, reviews, an admin console and an AI assistant that speaks Malayalam.",
  },
  {
    id: "next",
    years: "Next",
    title: "Artificial intelligence and machine learning",
    place: "Alongside the BCA",
    body: "Studying the foundations of AI and machine learning, to connect the software I build with systems that learn.",
  },
];

export type Project = {
  slug: string;
  code: string;
  title: string;
  kind: string;
  year: string;
  status: "In development" | "Completed";
  summary: string;
  cover: { src: string; alt: string; width: number; height: number; placeholder?: boolean };
  stack: string[];
  github?: string;
  live?: string;
  highlights: string[];
  numbers?: { value: string; label: string }[];
  sections: { heading: string; body?: string; points?: string[] }[];
  gallery?: { src: string; alt: string; caption: string; width: number; height: number }[];
};

export const projects: Project[] = [
  {
    slug: "work-buddy",
    code: "WB",
    title: "Work Buddy",
    kind: "Full-stack web platform",
    year: "2026",
    status: "In development",
    summary:
      "An AI-assisted platform that connects people across Kerala’s 14 districts with admin-verified local skilled workers: electricians, plumbers, carpenters, AC technicians and more. Fully bilingual in English and Malayalam.",
    cover: {
      src: "/images/projects/work-buddy-cover.webp",
      alt: "Work Buddy home page placeholder: search for trusted skilled workers near you",
      width: 1600,
      height: 1000,
      placeholder: true,
    },
    stack: [
      "Next.js 16",
      "NestJS",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Firebase Auth",
      "Socket.IO",
      "Gemini API",
      "Cloudinary",
      "Tailwind CSS",
      "shadcn/ui",
      "Zod",
      "Vitest",
    ],
    github: "https://github.com/anvithaik/work-buddy",
    highlights: [
      "An AI assistant, by text or by voice in Malayalam or English, that recommends real available workers",
      "Slot booking that moves from pending to accepted, in progress and completed",
      "Real-time chat and notifications over Socket.IO",
      "Admin approval for every worker, plus reviews, reports and moderation",
    ],
    numbers: [
      { value: "90", label: "API tests passing" },
      { value: "30", label: "routes in the web app" },
      { value: "664", label: "translation keys, English and Malayalam" },
      { value: "14", label: "districts of Kerala covered" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Finding a reliable electrician or plumber in Kerala usually means scrolling phone contacts or asking neighbours. Work Buddy lets people search verified workers in their own district, check experience and reviews, and contact them through the platform, in English or Malayalam.",
      },
      {
        heading: "What it does",
        points: [
          "Search and filter workers by service, district, PIN code, experience, rating and availability, with shareable filter URLs.",
          "Anyone can apply to become a worker. An admin reviews each application and approves or rejects it with a reason.",
          "Workers publish availability slots. Customers request a slot, and requests move through pending, accepted, in progress and completed. Phone numbers are shared only after a request is accepted.",
          "Customers and workers chat in real time with text and photos and seen ticks. A notification bell updates live.",
          "Reviews can be left after a completed job. Reports go to admins, who can hide reviews or suspend accounts.",
          "An AI assistant asks for the service, place and date, then recommends up to five real available workers, scored by rating, distance, availability, experience and completed jobs.",
        ],
      },
      {
        heading: "How it’s built",
        points: [
          "A monorepo with npm workspaces: a Next.js 16 web app, a NestJS API, and a shared package of Zod schemas used by both the forms and the API.",
          "MongoDB with Mongoose. Booking acceptance, worker approval and account suspension each run in one database transaction, so the system never ends up half-updated.",
          "Firebase Authentication with email verification and Google sign-in, checked on the API by a guard that is secure by default.",
          "Live notifications are pushed through Socket.IO only after a transaction commits, so a retried write never shows a wrong popup.",
          "Photos upload directly to Cloudinary with signed requests, so the secret never leaves the server.",
          "Gemini runs behind a strict JSON schema. Every value the model returns is validated, and result messages are written by the app from real data, not by the model.",
        ],
      },
      {
        heading: "Language",
        body: "The whole interface works in English and Malayalam through next-intl: 664 translation keys kept in exact parity. The assistant accepts voice in either language and reads replies aloud with the browser’s voice where one is available.",
      },
    ],
  },
  {
    slug: "student-management-system",
    code: "SMS",
    title: "Student Management System",
    kind: "MERN stack application",
    year: "2026",
    status: "Completed",
    summary:
      "A full-stack web application for managing student records end to end: user registration and login, then adding, viewing, editing and deleting student profiles through a REST API.",
    cover: {
      src: "/images/projects/sms-dashboard.jpg",
      alt: "Student Management System: the Add New Student form beside the student records table",
      width: 1865,
      height: 887,
    },
    stack: ["MongoDB", "Express", "React", "Node.js", "Mongoose", "React Router", "REST API"],
    github: "https://github.com/anvithaik/student_management_system",
    highlights: [
      "User registration and login",
      "Add, view, edit and delete student records",
      "An Express REST API with create, read, update and delete routes",
      "Data stored in MongoDB through Mongoose models",
    ],
    sections: [
      {
        heading: "Overview",
        body: "A complete CRUD application on the MERN stack. Users register and log in, then manage a table of student records: name, email, roll number and phone. It covers the full path from a React form to an Express REST API to a MongoDB document.",
      },
      {
        heading: "What it does",
        points: [
          "Registration and login screens, with required-field checks on the server.",
          "A form to add students, beside a records table with edit and delete actions.",
          "Express routes for each operation: POST, GET, PUT and DELETE on /std.",
          "React Router for the login, register and home screens.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/sms-dashboard.jpg",
        alt: "Student Management System records dashboard with add form and table",
        caption: "Records dashboard",
        width: 1865,
        height: 887,
      },
      {
        src: "/images/projects/sms-login.jpg",
        alt: "Student Management System login and registration screen",
        caption: "Login and registration",
        width: 1024,
        height: 632,
      },
    ],
  },
];

export type ElementGroup = "Languages" | "Front end" | "Back end" | "Data" | "Tools";

export type StackElement = {
  n: number;
  symbol: string;
  name: string;
  group: ElementGroup;
  usedIn: string[];
};

const WB = "Work Buddy";
const SMS = "Student Management System";
const RISS = "RISS internship";
const BCA = "BCA coursework";

export const elementGroups: ElementGroup[] = ["Languages", "Front end", "Back end", "Data", "Tools"];

export const elements: StackElement[] = [
  { n: 1, symbol: "C", name: "C", group: "Languages", usedIn: [BCA] },
  { n: 2, symbol: "Cp", name: "C++", group: "Languages", usedIn: [BCA] },
  { n: 3, symbol: "Jv", name: "Java", group: "Languages", usedIn: [BCA] },
  { n: 4, symbol: "Py", name: "Python", group: "Languages", usedIn: [] },
  { n: 5, symbol: "Js", name: "JavaScript", group: "Languages", usedIn: [SMS, RISS] },
  { n: 6, symbol: "Ts", name: "TypeScript", group: "Languages", usedIn: [WB] },
  { n: 7, symbol: "Ph", name: "PHP", group: "Languages", usedIn: [] },
  { n: 8, symbol: "Sq", name: "SQL", group: "Languages", usedIn: [] },
  { n: 9, symbol: "Ht", name: "HTML5", group: "Front end", usedIn: [RISS] },
  { n: 10, symbol: "Cs", name: "CSS3", group: "Front end", usedIn: [RISS] },
  { n: 11, symbol: "Re", name: "React", group: "Front end", usedIn: [WB, SMS, RISS] },
  { n: 12, symbol: "Nx", name: "Next.js", group: "Front end", usedIn: [WB] },
  { n: 13, symbol: "Tw", name: "Tailwind CSS", group: "Front end", usedIn: [WB] },
  { n: 14, symbol: "No", name: "Node.js", group: "Back end", usedIn: [WB, SMS, RISS] },
  { n: 15, symbol: "Ex", name: "Express", group: "Back end", usedIn: [SMS, RISS] },
  { n: 16, symbol: "Ns", name: "NestJS", group: "Back end", usedIn: [WB] },
  { n: 17, symbol: "So", name: "Socket.IO", group: "Back end", usedIn: [WB] },
  { n: 18, symbol: "Fb", name: "Firebase", group: "Back end", usedIn: [WB] },
  { n: 19, symbol: "Mg", name: "MongoDB", group: "Data", usedIn: [WB, SMS, RISS] },
  { n: 20, symbol: "Mo", name: "Mongoose", group: "Data", usedIn: [WB, SMS, RISS] },
  { n: 21, symbol: "My", name: "MySQL", group: "Data", usedIn: [] },
  { n: 22, symbol: "Gt", name: "Git", group: "Tools", usedIn: [WB] },
  { n: 23, symbol: "Gh", name: "GitHub", group: "Tools", usedIn: [WB, SMS] },
  { n: 24, symbol: "Vs", name: "VS Code", group: "Tools", usedIn: [] },
  { n: 25, symbol: "Pm", name: "Postman", group: "Tools", usedIn: [] },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "ITM College of Arts and Science, Mayyil",
    affiliation: "Kannur University",
    period: "July 2024 – 2027",
    status: "3rd year, pursuing",
    detail:
      "Programming foundations in C, C++ and Java; database systems; web technologies; artificial intelligence and machine learning.",
  },
  {
    degree: "Higher Secondary Education, Biology Science",
    institution: "Chelora Higher Secondary School",
    affiliation: "",
    period: "July 2022 – March 2024",
    status: "Completed",
    detail: "",
  },
];

export const experience = [
  {
    role: "MERN Stack Development Intern",
    company: "RISS Technologies",
    location: "Kannur, Kerala",
    period: "15 June 2026 – 4 July 2026",
    hours: "120 hours",
    program: "FYUGP Internship Program",
    points: [
      "Practical training in responsive front-end development with HTML5, CSS3, JavaScript (ES6+) and React.",
      "Worked on REST APIs with Node.js and Express, and data persistence with MongoDB and Mongoose.",
      "Covered authentication workflows using JSON Web Tokens.",
    ],
  },
];

export const skillsForResume: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "C", "C++", "Python", "PHP", "SQL"] },
  { group: "Front end", items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { group: "Back end", items: ["Node.js", "Express", "NestJS", "REST APIs", "Socket.IO", "Firebase Auth", "JWT"] },
  { group: "Data", items: ["MongoDB", "Mongoose", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Postman"] },
];

export const strengths = ["Problem solving", "Clear communication", "Continuous learning"];

export const sections = [
  { id: "story", label: "Story" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Tools" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * The story, chapter by chapter. Every line is from her real record
 * (see content/profile.ts); the shapes only illustrate it.
 */

export const F = {
  rain: 0,
  name: 1,
  drop: 2,
  leaf: 3,
  code: 4,
  river: 5,
  network: 6,
  table: 7,
  neural: 8,
  ml: 9,
} as const;

export type Extra = "certificate" | "work-buddy" | "student-management-system" | "portrait";

export type Chapter = {
  id: string;
  /** Short name for the progress label. */
  label: string;
  kicker: string;
  title: string;
  /** Set in Malayalam, for the last chapter. */
  titleLang?: "ml";
  body: string[];
  formation: number;
  /** Which side the words sit on, on a wide screen; the shape takes the other. */
  side: "left" | "right";
  offset: [number, number];
  turn: number;
  scale: number;
  bg: string;
  color: string;
  extra?: Extra;
};

/** The opening: rain that gathers into her name. Not counted as a chapter. */
export const opening = {
  formation: F.name,
  offset: [0, 0.04] as [number, number],
  turn: 0,
  scale: 1,
  bg: "#0b1410",
  color: "#efe8da",
};

export const chapters: Chapter[] = [
  {
    id: "story",
    label: "A drop",
    kicker: "Kannur, Kerala",
    title: "It starts with a drop",
    body: [
      "Every river starts small. Mine started in Kannur, in a biology classroom, a long way from code.",
    ],
    formation: F.drop,
    side: "left",
    offset: [0.2, 0],
    turn: 0.3,
    scale: 1,
    bg: "#0b1410",
    color: "#cfe3dc",
  },
  {
    id: "biology",
    label: "Biology",
    kicker: "2022 – 2024",
    title: "Biology first",
    body: [
      "Higher Secondary in the Biology Science stream at Chelora Higher Secondary School.",
      "That’s where the curiosity about how things work began, before it turned to computers.",
    ],
    formation: F.leaf,
    side: "right",
    offset: [-0.2, 0],
    turn: -0.25,
    scale: 1,
    bg: "#0d2017",
    color: "#b9d49b",
  },
  {
    id: "bca",
    label: "BCA",
    kicker: "2024 – 2027",
    title: "One language at a time",
    body: [
      "A Bachelor of Computer Applications at ITM College of Arts and Science, Mayyil, under Kannur University. Now in the third year.",
      "C, then C++, then Java. Then databases, web technologies, and AI and machine learning.",
    ],
    formation: F.code,
    side: "left",
    offset: [0.21, 0.02],
    turn: -0.18,
    scale: 1,
    bg: "#0b1a1e",
    color: "#d6e6e0",
  },
  {
    id: "internship",
    label: "Internship",
    kicker: "15 June – 4 July 2026",
    title: "Four streams, one river",
    body: [
      "A 120-hour MERN stack internship at RISS Technologies, Kannur, in the first weeks of the monsoon.",
      "MongoDB, Express, React and Node.js, joined into one application: responsive front ends, REST APIs, Mongoose models and JSON Web Token authentication.",
    ],
    formation: F.river,
    side: "right",
    offset: [-0.17, 0.04],
    turn: 0.12,
    scale: 0.95,
    bg: "#0a1b20",
    color: "#f2c879",
    extra: "certificate",
  },
  {
    id: "work",
    label: "Work Buddy",
    kicker: "2026, in development",
    title: "Building Work Buddy",
    body: [
      "A platform that connects people across Kerala’s 14 districts with admin-verified local workers, in English and Malayalam.",
      "Bookings, real-time chat, reviews, an admin console, and a Gemini assistant that recommends real available workers. Next.js, NestJS and MongoDB.",
    ],
    formation: F.network,
    side: "left",
    offset: [0.2, 0],
    turn: -0.3,
    scale: 0.92,
    bg: "#1d130e",
    color: "#f09a70",
    extra: "work-buddy",
  },
  {
    id: "records",
    label: "Records",
    kicker: "2026, completed",
    title: "Student Management System",
    body: [
      "A MERN application for managing student records end to end: register, log in, then add, view, edit and delete students through a REST API.",
    ],
    formation: F.table,
    side: "right",
    offset: [-0.19, 0.02],
    turn: 0.35,
    scale: 0.9,
    bg: "#16110e",
    color: "#efe8da",
    extra: "student-management-system",
  },
  {
    id: "next",
    label: "Next",
    kicker: "Now",
    title: "Next: how machines learn",
    body: [
      "Alongside the BCA I’m studying the foundations of artificial intelligence and machine learning, to connect the software I build with systems that learn.",
    ],
    formation: F.neural,
    side: "left",
    offset: [0.2, 0],
    turn: -0.35,
    scale: 0.95,
    bg: "#0e1820",
    color: "#e8dcc8",
  },
];

/** The last chapter, after the tools: the particles write her name in Malayalam on the red earth. */
export const finale: Chapter = {
  id: "about",
  label: "Hello",
  kicker: "Full-stack developer, Kannur",
  title: "Hello, I’m Anvitha",
  body: [
    "That’s my story so far. I’m looking for a full-time role as a full-stack developer, and I’d like the next chapter to be with your team.",
  ],
  formation: F.ml,
  side: "left",
  offset: [0.2, 0.02],
  turn: 0,
  scale: 1,
  bg: "#a63f25",
  color: "#f5e3d6",
  extra: "portrait",
};

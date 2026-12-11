import type { ShapeName } from "@/components/m3e/shape"

import casualPhoto from "../assets/profile.jpeg"
import professionalPhoto from "../assets/profile_professional.jpg"
import materialFormsImage from "../assets/projects/material-forms.webp"
import aisImage from "../assets/projects/ais-ng.webp"
import forCareImage from "../assets/projects/forcare.webp"
import synCareImage from "../assets/projects/syncare.webp"
import compfestImage from "../assets/projects/compfest.webp"
import tugasImage from "../assets/projects/tugas-tracker.webp"
import nimenimeImage from "../assets/projects/nimenime.webp"
import knightImage from "../assets/projects/knight.webp"
import smolImage from "../assets/projects/smol.webp"
import epicImage from "../assets/projects/epic.webp"
import portfolioImage from "../assets/projects/portfolio.webp"

export const person = {
  name: "Muhammad Faza Al-Banna",
  email: "hello@frxskie.me",
  intro: "I study Information Systems at the University of Indonesia. I build tools for the things people juggle every day, from picking classes to planning the next homecare visit.",
  city: "Jakarta, Indonesia",
  availability: "Open to opportunities",
  now: "Studying software development, databases, and systems analysis",
  cv: "https://docs.google.com/document/d/1acOrOqFPzBbbeMlfsPSdFH-n_0Dg4jNW/edit?usp=sharing&ouid=106393277389568316566&rtpof=true&sd=true",
  contactForm: "https://formsubmit.co/2c7a81099a9584b7dfd2ef87615d7a2d",
  contactReturn: "https://faza-al-banna.netlify.app/#contact",
  photos: {
    professional: { src: professionalPhoto, alt: "Formal portrait of Muhammad Faza Al-Banna", caption: "Professional" },
    casual: { src: casualPhoto, alt: "Casual portrait of Faza", caption: "At the campus" },
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/faza-al-banna", icon: "linkedin", bg: "#0A66C2", fg: "#FFFFFF" },
    { label: "GitHub", href: "https://github.com/Frsxk", icon: "github", bg: "#F6F8FA", fg: "#1F2328" },
    { label: "Instagram", href: "https://instagram.com/faza_0810", icon: "instagram", bg: "#C13584", fg: "#FFFFFF" },
    { label: "Discord", href: "https://discord.com/users/543313602942337035", icon: "discord", bg: "#5865F2", fg: "#FFFFFF" },
  ],
}

export const about = {
  statement: "I got into programming because I wanted to understand how the digital systems I use every day actually work.",
  bio: [
    "I learned JavaScript by building a browser game and teaching a Discord bot to manage channels. These days I’m just as interested in what happens behind a screen. What should a registration system do when two classes overlap? Who gets the final say before a care plan reaches a patient?",
    "My interests span web and game development, software engineering, and open source. Through Dicoding, I’ve also been exploring cloud computing, artificial intelligence, and machine learning.",
  ],
}

export type Role = {
  years: string
  title: string
  company: string
  summary: string
  highlights: string[]
  shape: ShapeName
}

export const experience: Role[] = [
  {
    years: "Apr 2026 – Present",
    title: "Software Engineer Staff",
    company: "COMPFEST 18 · Fasilkom UI",
    summary: "Building the main website for COMPFEST 18, Fasilkom UI’s annual IT event, alongside the software engineering team.",
    highlights: [
      "Built the competition landing page, from the hero and timeline to a bento grid of past COMPFEST memories with smooth scrolling.",
      "Built the Main Event Playground challenge pages, where visitors scan booth QR codes to earn Arena Points and review their history.",
      "Completed three internal classes for SE staff, one each on frontend, backend, and DevOps.",
    ],
    shape: "12-sided-cookie",
  },
  {
    years: "Nov 2025",
    title: "Web Development Open Class",
    company: "RISTEK Fasilkom UI",
    summary: "Spent a month learning how a web app fits together, from the interface to the server and the container it ships in.",
    highlights: [
      "Studied frontend and backend development, with Docker for DevOps.",
      "Built Tugas Tracker, a full-stack assignment planner, as my final project.",
    ],
    shape: "puffy-diamond",
  },
  {
    years: "Jul – Oct 2025",
    title: "Google Cloud Arcade Participant",
    company: "Dicoding · Google Cloud",
    summary: "Joined the Arcade Facilitator Program to learn Google Cloud the playful way, one game-based lab at a time in a real cloud console.",
    highlights: ["Worked through Arcade labs on cloud computing, machine learning, and AI."],
    shape: "sunny",
  },
  {
    years: "Jul – Sep 2025",
    title: "Programming Basics Mentor",
    company: "DDP-0 (Dasar-Dasar Pemrograman 0)",
    summary: "Helped freshmen make the jump to university-level programming.",
    highlights: [
      "Taught core Python concepts to students meeting computer science for the first time.",
      "Led hands-on lab sessions where they put each new concept into code.",
    ],
    shape: "7-sided-cookie",
  },
  {
    years: "Jan – Jun 2025",
    title: "ElevAIte with Dicoding",
    company: "Dicoding · Microsoft",
    summary: "Spent six months on Microsoft Learn, getting to know AI and the data work that comes before it.",
    highlights: ["Followed Dicoding’s learning plans in artificial intelligence and data engineering."],
    shape: "8-leaf-clover",
  },
  {
    years: "Sep – Nov 2024",
    title: "Front-End Web Development Intern",
    company: "BEM Fasilkom UI",
    summary: "My first time building software as part of a team, through the PTI track of Sekolah BEM Fasilkom.",
    highlights: [
      "Built a responsive, movie-themed website in React.",
      "Worked with backend developers to connect the interface to their systems.",
    ],
    shape: "soft-burst",
  },
  {
    years: "2024 – Present",
    title: "Information Systems Student",
    company: "University of Indonesia",
    summary: "Studying how organizations run on software, and how to build the software they run on.",
    highlights: [
      "Coursework spans software development, database management, and systems analysis.",
      "Outside class, I put it to work at COMPFEST and in RISTEK’s open class.",
    ],
    shape: "flower",
  },
]

export const projectKinds = ["Web", "Mobile", "Hackathon", "Games", "Discord"] as const
export type Kind = (typeof projectKinds)[number]

export type ArtShape = {
  name: ShapeName
  hover: ShapeName
  /** tailwind background class from the M3 color roles */
  fill: string
  /** position and size in % of the art box */
  x: number
  y: number
  size: number
  rotate: number
}

export type Project = {
  id: string
  title: string
  role: string
  kinds: Kind[]
  blurb: string
  description: string
  screenshot: { src: string; alt: string }
  repositories?: { label: string; href: string }[]
  live?: string
  stack: string[]
  bg: string
  art: ArtShape[]
}

export const projects: Project[] = [
  {
    id: "material-forms",
    title: "Material Forms",
    role: "Full-stack development · RISTEK recruitment",
    kinds: ["Web"],
    blurb: "From a blank form to a chart of answers, all in one place.",
    description: "I built both sides of Material Forms. Authors can mix eight question types, drag questions into order, and share a form while their edits save automatically. Once responses arrive, a rating gets a different chart from a multiple-choice question, and the raw answers are a CSV export away.",
    screenshot: { src: materialFormsImage, alt: "Material Forms preview of a review form with multiple-choice and long-answer questions" },
    stack: ["Next.js", "TypeScript", "Elysia", "Prisma", "PostgreSQL"],
    live: "https://material-forms.netlify.app/",
    repositories: [
      { label: "Frontend on GitHub", href: "https://github.com/Frsxk/material-forms" },
      { label: "API on GitHub", href: "https://github.com/Frsxk/material-backend" },
    ],
    bg: "bg-primary-container",
    art: [
      { name: "square", hover: "4-sided-cookie", fill: "bg-primary", x: 13, y: 14, size: 47, rotate: -8 },
      { name: "pill", hover: "arch", fill: "bg-secondary", x: 54, y: 47, size: 34, rotate: 20 },
      { name: "circle", hover: "sunny", fill: "bg-tertiary", x: 66, y: 12, size: 17, rotate: 0 },
    ],
  },
  {
    id: "compfest-18",
    title: "COMPFEST 18 Main Website",
    role: "Software Engineer Staff · COMPFEST 18",
    kinds: ["Web"],
    blurb: "Where thousands of participants find their competition, academy, or event.",
    description: "COMPFEST is Fasilkom UI’s annual IT event, and its main website is where participants explore competitions, register their teams, and follow the main event. I built the competition landing page, carrying visitors from the hero through the timeline to a bento grid of memories from past editions. For the Main Event, I built the Playground challenge pages: visitors complete a booth challenge, scan the staff’s QR code, and watch their Arena Points add up. The source code is private to COMPFEST.",
    screenshot: { src: compfestImage, alt: "COMPFEST 18 homepage carousel showing the Competition card and its Explore Competition button" },
    stack: ["React Router", "React", "TypeScript", "Tailwind CSS", "TanStack Query"],
    live: "https://compfest.id",
    bg: "bg-tertiary-container",
    art: [
      { name: "12-sided-cookie", hover: "very-sunny", fill: "bg-tertiary", x: 10, y: 12, size: 52, rotate: 0 },
      { name: "pill", hover: "arch", fill: "bg-primary", x: 54, y: 46, size: 34, rotate: -30 },
    ],
  },
  {
    id: "ais-ng",
    title: "AIS-NG",
    role: "Full-stack development · COMPFEST recruitment",
    kinds: ["Web"],
    blurb: "Can this class fit my timetable and my credit limit?",
    description: "I built an academic information system around the decisions students and lecturers make each semester. Students can assemble a timetable while the API checks overlapping sessions, available seats, and credit limits. Lecturers set assessment weights and publish grades that feed into the student’s transcript.",
    screenshot: { src: aisImage, alt: "AIS-NG course registration showing 9 of 24 credits used and a Monday class that conflicts with Database Systems in a demo schedule" },
    stack: ["React Router", "NestJS", "Drizzle ORM", "PostgreSQL"],
    repositories: [
      { label: "Frontend on GitHub", href: "https://github.com/Frsxk/ais-fe" },
      { label: "API on GitHub", href: "https://github.com/Frsxk/ais-be" },
    ],
    bg: "bg-secondary-container",
    art: [
      { name: "diamond", hover: "gem", fill: "bg-secondary", x: 12, y: 9, size: 52, rotate: 5 },
      { name: "semicircle", hover: "fan", fill: "bg-on-secondary-container", x: 49, y: 45, size: 39, rotate: -20 },
    ],
  },
  {
    id: "forcare",
    title: "ForCare",
    role: "Backend developer · Team fourgoat · Logicodix Hackathon",
    kinds: ["Web", "Hackathon"],
    blurb: "A homecare visit starts with a request. Both patient and nurse get a say in what happens next.",
    description: "I built the backend for our team’s patient follow-up prototype. Patients can request a nurse’s available time, nurses can propose a change, and the patient confirms the new slot. I also worked on the review step that lets a nurse check AI-drafted guidance before sharing it with a patient.",
    screenshot: { src: forCareImage, alt: "ForCare nurse’s view of a demo homecare visit, with the current appointment, a replacement time search, and a field for the patient’s reason for rescheduling" },
    stack: ["TypeScript", "Bun", "Elysia", "PostgreSQL", "LangGraph"],
    bg: "bg-tertiary-container",
    art: [
      { name: "heart", hover: "flower", fill: "bg-tertiary", x: 12, y: 18, size: 50, rotate: -8 },
      { name: "arch", hover: "pill", fill: "bg-secondary", x: 55, y: 35, size: 34, rotate: 15 },
    ],
  },
  {
    id: "syncare",
    title: "SynCare",
    role: "Post-discharge care prototype · Hacktiv8 × IBM Hackathon",
    kinds: ["Mobile", "Web", "Hackathon"],
    blurb: "A patient checks in from home. A nurse can pick up the same thread from the ward.",
    description: "SynCare explores the days after a heart-failure patient leaves hospital. In the Flutter app, a patient can record a check-in and revisit an approved care plan. A nurse sees that history in a separate dashboard and can review flagged changes. The hackathon prototype uses synthetic patient data.",
    screenshot: { src: synCareImage, alt: "SynCare mobile home screen showing a synthetic patient’s check-in, care plan, and follow-up summary" },
    stack: ["Flutter", "Dart", "Next.js", "Elysia", "Langflow"],
    bg: "bg-primary-container",
    art: [
      { name: "oval", hover: "pill", fill: "bg-primary", x: 12, y: 15, size: 50, rotate: -25 },
      { name: "4-leaf-clover", hover: "soft-burst", fill: "bg-tertiary", x: 53, y: 36, size: 37, rotate: 15 },
    ],
  },
  {
    id: "tugas-tracker",
    title: "Tugas Tracker",
    role: "Full-stack development · RISTEK Web Dev Open Class",
    kinds: ["Web"],
    blurb: "Every tugas counted down, with grades and absences kept right beside it.",
    description: "What should I work on next? I built Tugas Tracker to answer that, first as my final project for RISTEK’s Web Dev Open Class and later in a full redesign. Each deadline counts down from H-3 to Hari H, and its badge grows sharper as the day gets closer. Assignments move across a board from pending to done, a grade calculator turns component scores into a semester IP, and an absence tracker shows how many meetings you can still miss.",
    screenshot: { src: tugasImage, alt: "Tugas Tracker homepage with the headline “Every tugas, counted down.” beside a Due next list of sample assignments marked with countdown badges" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Express", "Prisma"],
    live: "https://tugas-tracker.netlify.app/",
    repositories: [
      { label: "Frontend on GitHub", href: "https://github.com/Frsxk/tugas-tracker-ristek" },
      { label: "API on GitHub", href: "https://github.com/Frsxk/tugas-tracker-backend" },
    ],
    bg: "bg-surface-container-highest",
    art: [
      { name: "square", hover: "puffy-diamond", fill: "bg-secondary", x: 10, y: 16, size: 42, rotate: -12 },
      { name: "arrow", hover: "slanted", fill: "bg-primary", x: 47, y: 40, size: 40, rotate: 0 },
    ],
  },
  {
    id: "smol-maiden",
    title: "Smol Maiden",
    role: "Independent project",
    kinds: ["Discord"],
    blurb: "A little Discord bot that gives members a room of their own.",
    description: "Smol Maiden started as my way of learning Discord.js. In the open-source v14 release, members can claim a channel, choose who can see it, and restore its previous permissions when they unlock it. MongoDB remembers who owns the room even after a rename.",
    stack: ["Discord.js v14", "Node.js", "MongoDB"],
    repositories: [{ label: "View on GitHub", href: "https://github.com/Frsxk/smol-maiden-bot" }],
    screenshot: { src: smolImage, alt: "Smol Maiden Discord application" },
    bg: "bg-secondary-container",
    art: [
      { name: "flower", hover: "4-leaf-clover", fill: "bg-secondary", x: 10, y: 10, size: 50, rotate: 0 },
      { name: "oval", hover: "bun", fill: "bg-primary", x: 54, y: 46, size: 32, rotate: -20 },
    ],
  },
  {
    id: "nimenime-hub",
    title: "NimeNime Hub",
    role: "Timedoor Academy · Web Development",
    kinds: ["Web"],
    blurb: "Anime and manga updates, one hand-built page at a time.",
    description: "For my Timedoor Academy web development final, I turned my interest in anime and manga into a small publication. I built the category pages and individual stories by hand, giving readers a path from the front page to the series they wanted to read about.",
    stack: ["HTML", "CSS", "JavaScript"],
    screenshot: { src: nimenimeImage, alt: "NimeNime Hub website" },
    repositories: [{ label: "View on GitHub", href: "https://github.com/Frsxk/weeb-site" }],
    live: "https://nimenime.netlify.app",
    bg: "bg-primary-container",
    art: [
      { name: "4-sided-cookie", hover: "8-leaf-clover", fill: "bg-primary", x: 8, y: 14, size: 58, rotate: -12 },
      { name: "pill", hover: "arch", fill: "bg-tertiary", x: 56, y: 40, size: 36, rotate: 30 },
      { name: "circle", hover: "sunny", fill: "bg-on-primary-container", x: 66, y: 8, size: 16, rotate: 0 },
    ],
  },
  {
    id: "knight-of-the-night",
    title: "Knight of The Night",
    role: "Timedoor Academy · Game Development",
    kinds: ["Games"],
    blurb: "Take a knight into the dungeon and see how far you can get.",
    description: "For my Timedoor Academy game development final, I built a dungeon adventure in Phaser. A tile map sets the stage, enemy movement gives the player something to react to, and a health bar makes each encounter count.",
    stack: ["Phaser 3", "Node.js"],
    screenshot: { src: knightImage, alt: "Knight of The Night game" },
    repositories: [{ label: "View on GitHub", href: "https://github.com/Frsxk/knight-of-the-night" }],
    live: "https://knight-of-the-night.netlify.app/",
    bg: "bg-tertiary-container",
    art: [
      { name: "hexagon", hover: "gem", fill: "bg-tertiary", x: 14, y: 18, size: 44, rotate: 0 },
      { name: "square", hover: "puffy-diamond", fill: "bg-on-tertiary-container", x: 52, y: 34, size: 34, rotate: 12 },
    ],
  },
  {
    id: "epic-selfbot",
    title: "Epic Selfbot",
    role: "Discord automation",
    kinds: ["Discord"],
    blurb: "A commissioned experiment in timing the routines of Epic RPG.",
    description: "Epic RPG gives hunting, farming, and training different cooldowns. For this JavaScript commission, I made those intervals configurable so the timing of one activity could change independently of the others.",
    stack: ["Discord.js", "Node.js"],
    screenshot: { src: epicImage, alt: "Epic Selfbot project" },
    repositories: [{ label: "View on GitHub", href: "https://github.com/Frsxk/Epic-selfbot" }],
    bg: "bg-surface-container-highest",
    art: [
      { name: "arrow", hover: "slanted", fill: "bg-primary", x: 12, y: 22, size: 40, rotate: 90 },
      { name: "pixel-circle", hover: "pixel-triangle", fill: "bg-tertiary", x: 54, y: 16, size: 30, rotate: 0 },
      { name: "semicircle", hover: "fan", fill: "bg-secondary", x: 48, y: 56, size: 28, rotate: 0 },
    ],
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    role: "Personal website",
    kinds: ["Web"],
    blurb: "A portfolio you can recolor as you explore.",
    description: "I built this site as a place to look inside my projects. Pick a color and the page builds a palette around it. Open a project and its card expands into the story, tools, and links.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    screenshot: { src: portfolioImage, alt: "Faza’s portfolio homepage in the raspberry theme, with his name beside a framed portrait and five color swatches" },
    repositories: [{ label: "View on GitHub", href: "https://github.com/Frsxk/portofolio-faza" }],
    live: "https://faza-al-banna.netlify.app",
    bg: "bg-primary",
    art: [
      { name: "burst", hover: "soft-boom", fill: "bg-primary-container", x: 18, y: 12, size: 56, rotate: 0 },
      { name: "heart", hover: "ghost-ish", fill: "bg-tertiary-container", x: 58, y: 50, size: 30, rotate: -8 },
    ],
  },
]

export const toolbox: { group: string; shape: ShapeName; items: string[] }[] = [
  {
    group: "Languages",
    shape: "4-leaf-clover",
    items: ["Python", "Java", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    group: "Libraries and runtimes",
    shape: "6-sided-cookie",
    items: ["React", "React Router", "Next.js", "Tailwind CSS", "Node.js", "Bun", "Elysia", "NestJS", "Discord.js", "Phaser 3"],
  },
  {
    group: "Development tools",
    shape: "sunny",
    items: ["Git", "Vite", "PostgreSQL", "Prisma", "Docker", "Netlify"],
  },
]

/* Each swatch is a curated trio fed to M3's dynamic color (variant "image"). */
export const seeds = [
  { name: "Raspberry", hex: "#B0275F", secondary: "#9C6B7C", tertiary: "#00897B", shape: "4-sided-cookie" },
  { name: "Kelp", hex: "#2E6B4F", secondary: "#6B7F6E", tertiary: "#E0A100", shape: "4-leaf-clover" },
  { name: "Marigold", hex: "#B8860B", secondary: "#8A7A5A", tertiary: "#4F5BD5", shape: "sunny" },
  { name: "Lagoon", hex: "#00658F", secondary: "#5F7A8A", tertiary: "#E0604A", shape: "gem" },
  { name: "Iris", hex: "#5B4BC4", secondary: "#7A7390", tertiary: "#8DA400", shape: "flower" },
] as const satisfies readonly { name: string; hex: string; secondary: string; tertiary: string; shape: ShapeName }[]

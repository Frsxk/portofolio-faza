import type { ShapeName } from "@/components/m3e/shape"

import casualPhoto from "../assets/profile.jpeg"
import professionalPhoto from "../assets/profile_professional.jpg"
import nimenimeImage from "../assets/projects/nimenime.webp"
import knightImage from "../assets/projects/knight.webp"
import smolImage from "../assets/projects/smol.webp"
import epicImage from "../assets/projects/epic.webp"
import portfolioImage from "../assets/projects/portfolio.webp"

export const person = {
  name: "Muhammad Faza Al-Banna",
  email: "hello@frxskie.me",
  intro: "I’m an Information Systems student at the University of Indonesia. I build websites, browser games, and Discord bots.",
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
    "At the University of Indonesia, I study how software, data, and people fit together. Building a game in Phaser and teaching myself Discord.js gave me two very different ways to put that curiosity to work.",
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
    years: "Jul 2025 – Present",
    title: "Google Cloud Arcade Fasilitator",
    company: "Dicoding · Google Cloud",
    summary: "Joined the Google Cloud Arcade scholarship through Dicoding.",
    highlights: ["Explore cloud computing, machine learning, and AI through game-based learning."],
    shape: "sunny",
  },
  {
    years: "Jan – Jun 2025",
    title: "ElevAIte with Dicoding",
    company: "Dicoding · Microsoft",
    summary: "Followed Dicoding’s learning plans on Microsoft Learn.",
    highlights: ["Studied artificial intelligence and data engineering."],
    shape: "8-leaf-clover",
  },
  {
    years: "Sep – Nov 2024",
    title: "Front-End Web Development Intern",
    company: "BEM Fasilkom UI",
    summary: "Joined the PTI team in Sekolah BEM Fasilkom.",
    highlights: ["Built a responsive, movie-themed website with React."],
    shape: "soft-burst",
  },
  {
    years: "2024 – Present",
    title: "Information Systems Student",
    company: "University of Indonesia",
    summary: "Pursuing a bachelor’s degree in Information Systems.",
    highlights: ["Focus areas include software development, database management, and systems analysis."],
    shape: "flower",
  },
]

export const projectKinds = ["Web", "Games", "Discord"] as const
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
  image: string
  imageAlt: string
  github?: string
  live?: string
  stack: string[]
  bg: string
  art: ArtShape[]
}

export const projects: Project[] = [
  {
    id: "nimenime-hub",
    title: "NimeNime Hub",
    role: "Timedoor Academy · Web Development",
    kinds: ["Web"],
    blurb: "A blog for anime and manga updates.",
    description: "I built NimeNime Hub from scratch with HTML, CSS, and JavaScript for my final project in Timedoor Academy’s Web Developer Program.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: nimenimeImage,
    imageAlt: "NimeNime Hub website",
    github: "https://github.com/Frsxk/weeb-site",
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
    blurb: "An adventure RPG you can play in the browser.",
    description: "I made Knight of The Night with Phaser 3 as my final project in Timedoor Academy’s Game Development Program.",
    stack: ["Phaser 3", "Node.js"],
    image: knightImage,
    imageAlt: "Knight of The Night game",
    github: "https://github.com/Frsxk/knight-of-the-night",
    live: "https://knight-of-the-night.netlify.app/",
    bg: "bg-tertiary-container",
    art: [
      { name: "hexagon", hover: "gem", fill: "bg-tertiary", x: 14, y: 18, size: 44, rotate: 0 },
      { name: "square", hover: "puffy-diamond", fill: "bg-on-tertiary-container", x: 52, y: 34, size: 34, rotate: 12 },
    ],
  },
  {
    id: "smol-maiden",
    title: "Smol Maiden",
    role: "Independent project",
    kinds: ["Discord"],
    blurb: "A multipurpose Discord bot for organizing channels.",
    description: "I taught myself Discord.js v13 while building Smol Maiden. The bot helps organize server channels. Its source code is private.",
    stack: ["Discord.js", "Node.js"],
    image: smolImage,
    imageAlt: "Smol Maiden Discord application",
    bg: "bg-secondary-container",
    art: [
      { name: "flower", hover: "4-leaf-clover", fill: "bg-secondary", x: 10, y: 10, size: 50, rotate: 0 },
      { name: "oval", hover: "bun", fill: "bg-primary", x: 54, y: 46, size: 32, rotate: -20 },
    ],
  },
  {
    id: "epic-selfbot",
    title: "Epic Selfbot",
    role: "Discord automation",
    kinds: ["Discord"],
    blurb: "A configurable automation tool for Epic RPG.",
    description: "I built Epic Selfbot with Discord.js to automate repetitive actions for players of the Epic RPG Discord bot.",
    stack: ["Discord.js", "Node.js"],
    image: epicImage,
    imageAlt: "Epic Selfbot project",
    github: "https://github.com/Frsxk/Epic-selfbot",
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
    blurb: "The site you’re exploring now.",
    description: "This is where I share my projects, experience, and the tools I work with. The current version uses React, TypeScript, and Material 3 Expressive components.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: portfolioImage,
    imageAlt: "Earlier version of Faza’s portfolio",
    github: "https://github.com/Frsxk/portofolio-faza",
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
    items: ["React", "Node.js", "Discord.js", "Phaser 3", "Tailwind CSS"],
  },
  {
    group: "Development tools",
    shape: "sunny",
    items: ["Git", "npm", "Vite", "Netlify"],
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

import type { ShapeName } from "@/components/m3e/shape"

import casualPhoto from "../assets/profile.jpeg"
import professionalPhoto from "../assets/profile_professional.jpg"

export const person = {
  name: "Muhammad Faza Al-Banna",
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

export type Kind = "Product" | "Motion" | "Tools"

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
  year: string
  role: string
  kinds: Kind[]
  blurb: string
  description: string
  outcomes: string[]
  stack: string[]
  bg: string
  art: ArtShape[]
}

export const projects: Project[] = [
  {
    id: "tidewater",
    title: "Tidewater motion system",
    year: "2025",
    role: "Lead, design and code",
    kinds: ["Product", "Motion"],
    blurb: "One set of springs for every screen in a banking app.",
    description:
      "Tidewater's apps had grown three different ideas of how things should move. I audited 120 transitions, reduced them to six named springs, and shipped them as tokens that designers use in Figma and engineers use in code.",
    outcomes: ["6 springs replace 40 easing curves", "Shared by iOS, Android and web", "Crash-free rate unchanged at launch"],
    stack: ["Figma", "React Native", "Motion", "Style Dictionary"],
    bg: "bg-primary-container",
    art: [
      { name: "4-sided-cookie", hover: "8-leaf-clover", fill: "bg-primary", x: 8, y: 14, size: 58, rotate: -12 },
      { name: "pill", hover: "arch", fill: "bg-tertiary", x: 56, y: 40, size: 36, rotate: 30 },
      { name: "circle", hover: "sunny", fill: "bg-on-primary-container", x: 66, y: 8, size: 16, rotate: 0 },
    ],
  },
  {
    id: "loom",
    title: "Loom Kit",
    year: "2024",
    role: "Creator, open source",
    kinds: ["Tools"],
    blurb: "An open-source React kit for accessible, animated forms.",
    description:
      "Loom Kit gives teams form fields that animate their validation states without losing focus or screen reader context. It started as a weekend project and now has a few hundred companies using it.",
    outcomes: ["4.2k GitHub stars", "Zero axe violations in the docs", "Used in 300+ production apps"],
    stack: ["TypeScript", "React", "Base UI", "Vitest"],
    bg: "bg-tertiary-container",
    art: [
      { name: "hexagon", hover: "gem", fill: "bg-tertiary", x: 14, y: 18, size: 44, rotate: 0 },
      { name: "square", hover: "puffy-diamond", fill: "bg-on-tertiary-container", x: 52, y: 34, size: 34, rotate: 12 },
    ],
  },
  {
    id: "fieldnotes",
    title: "Field Notes",
    year: "2024",
    role: "Product designer",
    kinds: ["Product"],
    blurb: "A note-taking app for botanists working offline.",
    description:
      "Botanists record observations in places with no signal and gloves on. Field Notes uses large targets, voice capture and a sync queue you can actually see.",
    outcomes: ["Used by 3 university herbaria", "Notes logged 2.4x faster than paper"],
    stack: ["Figma", "SwiftUI", "SQLite"],
    bg: "bg-secondary-container",
    art: [
      { name: "flower", hover: "4-leaf-clover", fill: "bg-secondary", x: 10, y: 10, size: 50, rotate: 0 },
      { name: "oval", hover: "bun", fill: "bg-primary", x: 54, y: 46, size: 32, rotate: -20 },
    ],
  },
  {
    id: "pulse",
    title: "Pulse Board",
    year: "2022",
    role: "Front-end lead",
    kinds: ["Product", "Tools"],
    blurb: "Live departure boards for 40 transit stations.",
    description:
      "Pulse Board shows departures, delays and platform changes on station screens. The hard part was motion that tells you something changed without making a whole platform look up at once.",
    outcomes: ["40 stations, 1 codebase", "Delay notices read 30% faster in tests"],
    stack: ["TypeScript", "Canvas", "WebSockets"],
    bg: "bg-surface-container-highest",
    art: [
      { name: "arrow", hover: "slanted", fill: "bg-primary", x: 12, y: 22, size: 40, rotate: 90 },
      { name: "pixel-circle", hover: "pixel-triangle", fill: "bg-tertiary", x: 54, y: 16, size: 30, rotate: 0 },
      { name: "semicircle", hover: "fan", fill: "bg-secondary", x: 48, y: 56, size: 28, rotate: 0 },
    ],
  },
  {
    id: "morphlab",
    title: "Morph Lab",
    year: "2025",
    role: "Side project",
    kinds: ["Motion", "Tools"],
    blurb: "A playground for morphing between any two shapes.",
    description:
      "Morph Lab lets you drop in two SVG shapes and tune the spring that morphs between them. It exports the result as CSS, Lottie or a React component.",
    outcomes: ["12k visitors in launch week", "Featured in a design newsletter"],
    stack: ["React", "Motion", "WebGL"],
    bg: "bg-primary",
    art: [
      { name: "burst", hover: "soft-boom", fill: "bg-primary-container", x: 18, y: 12, size: 56, rotate: 0 },
      { name: "heart", hover: "ghost-ish", fill: "bg-tertiary-container", x: 58, y: 50, size: 30, rotate: -8 },
    ],
  },
  {
    id: "sprout",
    title: "Sprout onboarding",
    year: "2021",
    role: "Motion designer",
    kinds: ["Motion"],
    blurb: "Onboarding for a reading app for kids aged 5 to 8.",
    description:
      "Kids skip text. Sprout's onboarding teaches the app through characters that react to taps, so a child learns by trying things rather than reading instructions.",
    outcomes: ["Onboarding completion up from 61% to 88%", "Built in Rive, shipped on iOS and Android"],
    stack: ["Rive", "After Effects", "Kotlin"],
    bg: "bg-tertiary",
    art: [
      { name: "puffy", hover: "very-sunny", fill: "bg-tertiary-container", x: 10, y: 20, size: 46, rotate: 0 },
      { name: "triangle", hover: "diamond", fill: "bg-on-tertiary", x: 58, y: 24, size: 26, rotate: 14 },
      { name: "9-sided-cookie", hover: "12-sided-cookie", fill: "bg-secondary-container", x: 54, y: 58, size: 24, rotate: 0 },
    ],
  },
]

export const toolbox: { group: string; shape: ShapeName; items: string[] }[] = [
  {
    group: "Design",
    shape: "4-leaf-clover",
    items: ["Figma", "Prototyping", "Design systems", "Typography", "Interaction design", "User research"],
  },
  {
    group: "Engineering",
    shape: "6-sided-cookie",
    items: ["TypeScript", "React", "CSS and Tailwind", "Accessibility", "WebGL", "Performance"],
  },
  {
    group: "Motion",
    shape: "sunny",
    items: ["Motion", "GSAP", "Rive", "Lottie", "After Effects", "Spring physics"],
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

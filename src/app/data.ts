import type { ShapeName } from "@/components/m3e/shape"

import casualPhoto from "../assets/portrait-casual.svg"
import professionalPhoto from "../assets/portrait-professional.svg"

/* Placeholder content. Swap these for your own. */

export const person = {
  contactForm: "https://formsubmit.co/2c7a81099a9584b7dfd2ef87615d7a2d",
  contactReturn: "https://faza-al-banna.netlify.app/#contact",
  first: "Juno",
  last: "Hartley",
  role: "Design engineer",
  intro:
    "I design and build interfaces that move: product UI, motion systems and the small tools that make both easier.",
  city: "Rotterdam",
  email: "hello@junohartley.example",
  availability: "Taking on freelance work from March",
  now: "Building a spring physics playground",
  /* Front and back of the hero frame. Replace with your own photos (3:4). */
  photos: {
    professional: { src: professionalPhoto, alt: "Portrait of Juno in work clothes", caption: "At work" },
    casual: { src: casualPhoto, alt: "Portrait of Juno in a hoodie", caption: "Off the clock" },
  },
  /* `icon` is a Simple Icons name bundled in src/app/brand-icons.ts; colors are each platform's own */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin", bg: "#0A66C2", fg: "#FFFFFF" },
    { label: "GitHub", href: "https://github.com/", icon: "github", bg: "#F6F8FA", fg: "#1F2328" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram", bg: "#C13584", fg: "#FFFFFF" },
    { label: "Discord", href: "https://discord.com/", icon: "discord", bg: "#5865F2", fg: "#FFFFFF" },
  ],
}

export const about = {
  statement:
    "I care about the half second between a tap and a response. That is where an interface either feels alive or feels broken.",
  bio: [
    "I started as a motion designer for games, moved into front-end engineering, and now work in the space between the two: prototyping in code, shipping design systems, and teaching teams how to make motion that helps rather than decorates.",
    "Outside of work I make generative posters, run a small type club, and keep a running list of every loading spinner I have ever liked.",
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
    years: "2023 to now",
    title: "Staff design engineer",
    company: "Tidewater Bank",
    summary: "Leading the motion system and component library for the mobile and web apps.",
    highlights: [
      "Built a spring-based motion spec shared by iOS, Android and web",
      "Cut time to ship a new screen from three weeks to five days",
      "Mentor to four designers learning to prototype in code",
    ],
    shape: "sunny",
  },
  {
    years: "2020 to 2023",
    title: "Senior front-end engineer",
    company: "Northloop Studio",
    summary: "Product UI for clients in transit, health and education.",
    highlights: [
      "Shipped a live transit board used in 40 stations",
      "Introduced accessibility audits into every sprint",
    ],
    shape: "8-leaf-clover",
  },
  {
    years: "2018 to 2020",
    title: "Motion designer",
    company: "Kestrel Games",
    summary: "Menus, transitions and UI animation for two console titles.",
    highlights: [
      "Designed the menu system for a title with 2M players",
      "Wrote the studio's first motion guidelines",
    ],
    shape: "soft-burst",
  },
  {
    years: "2016 to 2018",
    title: "Junior designer",
    company: "Parcel & Pine",
    summary: "Brand, print and web work at a small agency. Learned to code on the side.",
    highlights: ["Built the agency's first in-house website", "Designed 30+ brand identities"],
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

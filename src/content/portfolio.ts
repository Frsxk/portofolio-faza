// Portfolio content for Muhammad Faza Al-Banna.
// Project facts come from the old portfolio and from each project's public
// repository. Code snippets are verbatim excerpts from those repositories,
// and each one links to its source file. Smol Maiden is closed source, so it
// has no snippet.
import project05ScreenshotSrc from "@/assets/project-05-screenshot.jpg"
import type { PortfolioContent, ProjectStudy } from "./types"

const studies = [
  {
    id: "project-01",
    indexLabel: "01",
    title: "NimeNime Hub",
    subtitle: "Anime and manga updates, in one blog",
    featured: true,
    category: "interface",
    editionTag: "Timedoor Academy Final Project",
    role: "Web development",
    stack: ["HTML", "CSS", "JavaScript"],
    summary:
      "A blog website for anime and manga updates, built with plain HTML, CSS, and JavaScript. It was the final project of the Timedoor Academy Web Developer Program.",
    problem:
      "Anime and manga updates arrive in many places. A reader needs one page where new updates are easy to find and each post is easy to read.",
    architecture:
      "Plain HTML pages styled with CSS. The home page opens with an auto-advancing slider, Anime and Manga pages each list their posts, and every post is its own page. JavaScript drives the slider and the scroll animations.",
    inquirySubject: "Discuss NimeNime Hub",
    links: {
      github: "https://github.com/Frsxk/weeb-site",
      live: "https://nimenime.netlify.app",
    },
    schematic: {
      src: "https://i.ibb.co.com/PszbgmD1/image-2025-08-12-171025313.png",
      alt: "Screenshot of the NimeNime Hub home page: a dark hero reading 'All about Anime & Manga. It's here.' with a Spy x Family Season 2 card.",
      caption: "Home page. The latest anime and manga news, with a featured story.",
      aspectWidth: 640,
      aspectHeight: 305,
      isIllustration: false,
    },
    architectureNotes: {
      overview:
        "The site is a set of static pages. The home page features stories in a slider, the Anime and Manga category pages list their posts, and each post is a separate HTML page linked from its category.",
      constraints: [
        "Plain HTML, CSS, and JavaScript only, with no framework or build step.",
        "New updates need a new post; there is no admin panel or database.",
        "The layout has to read well on a phone as well as a desktop.",
      ],
      tradeoffs: [
        { decision: "Use plain HTML, CSS, and JavaScript", rationale: "The site stays simple to host, but every page is written by hand." },
        { decision: "Keep posts as static pages", rationale: "Pages load fast with no server work, but updates need file edits." },
        { decision: "Give anime and manga their own pages", rationale: "Readers go straight to the topic they follow, but each new post has to be linked from the right category page by hand." },
      ],
      snippet: {
        filename: "main.js",
        language: "JavaScript",
        code: `var manualNav = function(manual) {
    slides.forEach(function(slide) {
        slide.classList.remove(\`active\`);

        buttons.forEach((btn) => {
            btn.classList.remove(\`active\`);
        });
    });

    slides[manual].classList.add(\`active\`);
    buttons[manual].classList.add(\`active\`);
}
buttons.forEach(function(btn, i) {
    btn.addEventListener(\`click\`, function() {
        manualNav(i);
        currentSlide = i;
    })
});`,
        sourceUrl: "https://github.com/Frsxk/weeb-site/blob/main/main.js",
      },
    },
  },
  {
    id: "project-02",
    indexLabel: "02",
    title: "Knight of the Night",
    subtitle: "An adventure RPG that runs in the browser",
    featured: false,
    category: "interface",
    editionTag: "Timedoor Academy Final Project",
    role: "Game development",
    stack: ["Phaser 3", "Node.js"],
    summary:
      "A web game with an adventure RPG theme, made with the Phaser 3 framework. It was the final project of the Timedoor Academy Game Development Program.",
    problem:
      "A browser game must start fast, teach its controls without a manual, and keep the player moving through the adventure.",
    architecture:
      "Phaser 3 runs the game loop in the browser with arcade physics. One scene holds the start screen, the knight, and the enemies; a second scene shows the game-over screen. Parcel, run on Node.js, bundles the game for the web.",
    inquirySubject: "Discuss Knight of the Night",
    links: {
      github: "https://github.com/Frsxk/knight-of-the-night",
      live: "https://knight-of-the-night.netlify.app/",
    },
    schematic: {
      src: "https://i.ibb.co.com/DHkZwLXX/image-2025-08-12-171329030.png",
      alt: "Screenshot of the Knight of the Night start screen: a pixel knight on a brick background with a START button.",
      caption: "Start screen. The knight, the title, and START.",
      aspectWidth: 640,
      aspectHeight: 597,
      isIllustration: false,
    },
    architectureNotes: {
      overview:
        "GameScene loads the sprite sheets, waits for START, then spawns a new enemy every three to five seconds while the knight moves with the arrow keys or WASD. When the knight's health bar runs out, GameOverScene shows the kill count and a button to play again.",
      constraints: [
        "The game runs in the browser, so it must work with keyboard input and a normal network connection.",
        "Phaser 3 owns the loop, so game code follows its scene structure.",
        "Art comes from sprite sheets and tilemaps that load once, before the scene starts.",
      ],
      tradeoffs: [
        { decision: "Use Phaser 3", rationale: "The framework handles the loop and rendering, but the game must fit its scene model." },
        { decision: "Keep the game in the browser", rationale: "Anyone can play from a link, but the game cannot use native device features." },
        { decision: "One adventure theme", rationale: "A single theme keeps art and story coherent, but it limits the range of levels." },
      ],
      snippet: {
        filename: "src/main.js",
        language: "JavaScript",
        code: `import Phaser from "phaser";

import GameScene from "./scenes/GameScene";
import GameOverSCene from "./scenes/GameOverScene";


const config = {
  type: Phaser.AUTO,
  width: 720,
  height: 680,
  physics: {
    default: "arcade",
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [GameScene, GameOverSCene],
};

export default new Phaser.Game(config);`,
        sourceUrl: "https://github.com/Frsxk/knight-of-the-night/blob/main/src/main.js",
      },
    },
  },
  {
    id: "project-03",
    indexLabel: "03",
    title: "Smol Maiden",
    subtitle: "A Discord bot for channel organization",
    featured: false,
    category: "systems",
    editionTag: "Independent Project",
    role: "Discord bot development",
    stack: ["Discord.js", "Node.js"],
    summary:
      "A Discord bot with several uses, focused on channel organization. It was built with Discord.js v13, independently and self-taught. The project is closed source. Try the bot by joining my Discord server.",
    problem:
      "A busy Discord server drifts out of order. Channels pile up, and moderators spend their time on chores instead of the community.",
    architecture:
      "A Node.js process runs a Discord.js v13 client. It listens for commands and events, then acts on channels: creating, sorting, and tidying them so the server stays readable.",
    inquirySubject: "Discuss Smol Maiden",
    schematic: {
      src: "https://i.ibb.co.com/5WBcfZHP/image-2025-08-12-171515683.png",
      alt: "Screenshot of the Smol Maiden Discord profile: the bot's anime avatar, name, and 'I'm frxskie's helper!!' bio.",
      caption: "Discord profile. The bot's avatar, name, and bio.",
      aspectWidth: 587,
      aspectHeight: 556,
      isIllustration: false,
    },
    architectureNotes: {
      overview:
        "The bot is a listener with a job list. Discord sends an event, the bot decides what the event asks for, and it changes channels only when the request is valid.",
      constraints: [
        "The bot runs on Discord.js v13, as stated in the old portfolio.",
        "The project is closed source, so no code link is published here.",
        "The bot can only change channels it has permission to manage.",
      ],
      tradeoffs: [
        { decision: "Build one bot for several tasks", rationale: "One bot is easier to run than many, but a fault in one task can affect the rest." },
        { decision: "Keep the project closed source", rationale: "The code stays private, but others cannot read it or run their own copy." },
        { decision: "Organize channels by command", rationale: "Commands give moderators control, but the bot does nothing until someone asks." },
      ],
    },
  },
  {
    id: "project-04",
    indexLabel: "04",
    title: "Epic Selfbot",
    subtitle: "Automation for the Epic RPG Discord bot",
    featured: false,
    category: "tooling",
    editionTag: "Commissioned Project",
    role: "Discord automation",
    stack: ["Discord.js", "Node.js"],
    summary:
      "A Discord.js project that automates tasks. It is an easy-to-configure tool made for the Epic RPG Discord bot.",
    problem:
      "Epic RPG asks for the same actions again and again. Doing them by hand takes time that could go to the game itself.",
    architecture:
      "A Node.js process logs in through discord.js-selfbot-v13 and sends each configured Epic RPG command on its own timer, set from the command's cooldown. A message listener reads the bot's replies to answer training questions.",
    inquirySubject: "Discuss Epic Selfbot",
    links: {
      github: "https://github.com/Frsxk/Epic-selfbot",
    },
    schematic: {
      src: "https://i.ibb.co.com/7JCfXJVz/image-2025-08-12-171451444.png",
      alt: "Screenshot of a terminal running Epic Selfbot: 'Successfully logged in' with completed hunt, work, farm, and training counts.",
      caption: "Terminal. The bot logs in and reports completed tasks.",
      aspectWidth: 360,
      aspectHeight: 188,
      isIllustration: false,
    },
    architectureNotes: {
      overview:
        "config.js names the commands and their cooldowns. On login, every enabled command gets a timer. A listener reads Epic RPG's replies, answers training questions, and stops the process when the bot asks for a captcha.",
      constraints: [
        "Actions are limited to what Epic RPG accepts in Discord.",
        "The schedule must be easy to configure, or the tool saves no time.",
        "There is no live demo; the tool runs as a local process.",
      ],
      tradeoffs: [
        { decision: "Automate repeated actions", rationale: "The user saves time, but the tool must keep working when Epic RPG changes." },
        { decision: "Keep configuration in one place", rationale: "Setup stays simple, but every change goes through that one file." },
        { decision: "Stop on a captcha", rationale: "The tool never tries to pass Epic RPG's guard check, so a person has to solve it and restart the tool." },
      ],
      snippet: {
        filename: "config.js",
        language: "JavaScript",
        code: `require('dotenv').config();

// Cooldown tolerance (0.05+ is safe, set it higher to lower epic guard encounter)
const tolerance = 0.05;

module.exports = {
    bot: '555955826880413696', // EPIC RPG bot id, do NOT change
    channel: '', //type in your channel id
    token: \`\${process.env.TOKEN}\`,

    // Customize your commands here (leave blank to turn off)
    huntCmd: 'rpg hunt',
    workCmd: 'rpg chop',
    farmCmd: 'rpg farm',
    trainingCmd: 'rpg training',
    adventureCmd: 'rpg adventure',
    invCheck: 'rpg inv',

    // Customize your cooldowns and reductions here (in minutes)
    huntCd: 1 + tolerance,
    workCd: 5 + tolerance,
    farmCd: 10 + tolerance,
    checkCd: 14 + tolerance,
    trainingCd: 15 + 0.1, // giving time to response
    adventureCd: 60 + tolerance,
    cdReduction: 1, // in decimal
}`,
        sourceUrl: "https://github.com/Frsxk/Epic-selfbot/blob/main/config.js",
      },
    },
  },
  {
    id: "project-05",
    indexLabel: "05",
    title: "Portfolio (This Website)",
    subtitle: "This portfolio, rebuilt as one page",
    featured: false,
    category: "interface",
    editionTag: "Personal Portfolio",
    role: "Design & development",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    summary:
      "A website that lists everything I have done, so the work can be used by everyone. It was made with React Router and Tailwind CSS, and has now been rebuilt as a single page with Material 3 Expressive.",
    problem:
      "A portfolio must answer three questions fast: who I am, what I have built, and how to reach me. The old site spread those answers across four pages.",
    architecture:
      "One page, four sections: hero, selected work, atelier, and contact. Content lives in one typed file, the design uses Material 3 Expressive components and Tidal Ink color roles, and the contact form posts to FormSubmit.",
    inquirySubject: "Discuss this portfolio",
    links: {
      github: "https://github.com/Frsxk/portofolio-faza",
      live: "https://faza-al-banna.netlify.app",
    },
    schematic: {
      src: project05ScreenshotSrc,
      alt: "Screenshot of the rebuilt portfolio home page: the hero with the owner's headline, professional portrait in the arch frame, real project photos, and brand-coloured social links.",
      caption: "The rebuilt site. One page, hero first.",
      aspectWidth: 800,
      aspectHeight: 434,
      isIllustration: false,
    },
    architectureNotes: {
      overview:
        "The page is one column of sections with anchors. The content file is the single source for identity, projects, and contact details, so an edit in one place updates the whole page.",
      constraints: [
        "One page with anchored sections instead of separate routes.",
        "Every project, link, and photo is real. Nothing on the page is placeholder content.",
        "The contact form sends the message itself instead of opening a mail app.",
      ],
      tradeoffs: [
        { decision: "Use one page with anchors", rationale: "Navigation stays simple, but the page grows long as projects are added." },
        { decision: "Keep content in one typed file", rationale: "Edits stay in one place, but the file grows with each project." },
        { decision: "Use FormSubmit for contact", rationale: "The form needs no server, but it depends on an outside service." },
      ],
      snippet: {
        filename: "src/components/sections/work-section.tsx",
        language: "TypeScript",
        code: `  function matchesFilters(project: ProjectStudy) {
    return (
      (category === "all" || project.category === category) &&
      stacks.every((stack) => project.stack.includes(stack))
    )
  }`,
        sourceUrl:
          "https://github.com/Frsxk/portofolio-faza/blob/main/src/components/sections/work-section.tsx",
      },
    },
  },
] as const satisfies readonly ProjectStudy[]

export const portfolioContent: PortfolioContent = {
  meta: {
    editionLabel: "Portfolio",
    tagline:
      "Information Systems student at University of Indonesia, based in Jakarta, Indonesia.",
    siteTitle: "Muhammad Faza Al-Banna | Information Systems Student & Developer",
    siteDescription:
      "Portfolio of Muhammad Faza Al-Banna, an Information Systems student at University of Indonesia. Web, Discord bots, and games, with five projects and a contact form.",
  },
  identity: {
    monogram: "FA",
    displayName: "Muhammad Faza Al-Banna",
    role: "Information Systems Student & Developer",
    locationLabel: "Jakarta, Indonesia",
    indexLine: "01 / INFORMATION SYSTEMS · UNIVERSITY OF INDONESIA",
    headline: "Information Systems student building for the web, Discord, and games.",
    positioning:
      "I am an undergraduate student at University of Indonesia, majoring in Information Systems. I like programming and computer science, and I learn by building: websites, Discord bots, and games.",
    primaryCta: { label: "View selected work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
    heroTelemetry: {
      id: "profile",
      title: "Profile",
      specs: [
        { label: "Study", value: "Information Systems, UI" },
        { label: "Location", value: "Jakarta, Indonesia" },
        { label: "Status", value: "Open to opportunities" },
      ],
    },
  },
  navigation: [
    { id: "work", label: "Selected Work", href: "#work" },
    { id: "atelier", label: "Atelier & Craft", href: "#atelier" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  work: {
    sectionIndex: "02 / SELECTED WORK",
    heading: "Selected work",
    lead: "Five projects, from the web and games to Discord bots. Each one lists its stack, its code, and its live demo where one exists.",
    categories: [
      { value: "all", label: "All Projects" },
      { value: "systems", label: "Systems" },
      { value: "interface", label: "Interface" },
      { value: "tooling", label: "Tooling" },
    ],
    filterStacks: ["HTML", "CSS", "JavaScript", "Phaser 3", "Discord.js", "Node.js", "React", "TypeScript", "Tailwind CSS"],
  },
  projects: studies,
  atelier: {
    sectionIndex: "03 / ATELIER & CRAFT",
    heading: "How I work",
    lead: "What I focus on, and the experience behind it.",
    principles: [
      {
        id: "build",
        title: "Learn by building.",
        body: "I learn new technology by building with it, from final projects at Timedoor Academy to a Discord bot I taught myself to write.",
      },
      {
        id: "real-use",
        title: "Build for real use.",
        body: "Each project can be tried or read: a live demo, public code, or a bot people can join. A screenshot alone does not make the list.",
      },
      {
        id: "keep-learning",
        title: "Keep learning.",
        body: "University of Indonesia, Dicoding programmes in AI and data engineering, and Google Cloud Arcade facilitation all feed the same habit: learn, build, repeat.",
      },
    ],
    studioNote: {
      title: "About this page",
      body: "This is a single-page portfolio. It lists five projects and the skills behind them. More projects will be added later.",
    },
    capabilitiesHeading: "Practice areas",
    capabilities: [
      {
        id: "web",
        title: "Web development",
        summary: "Websites and interfaces with HTML, CSS, JavaScript, React, and TypeScript.",
        deliverables: [
          "Responsive pages",
          "Blog and portfolio sites",
          "Front-end internship at BEM Fasilkom UI, Sep to Nov 2024",
        ],
        tools: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
      },
      {
        id: "discord-bots",
        title: "Discord bots",
        summary: "Bots for channel organization and automation, built with Discord.js and Node.js.",
        deliverables: ["Channel organization", "Automated tasks", "Bots people can join and use"],
        tools: ["Discord.js", "Node.js"],
      },
      {
        id: "games",
        title: "Game development",
        summary: "Web games with Phaser 3, from adventure RPG mechanics to a playable demo.",
        deliverables: ["Adventure RPG gameplay", "Playable web demo"],
        tools: ["Phaser 3", "Node.js"],
      },
      {
        id: "cloud-ai",
        title: "Cloud & AI learning",
        summary: "Cloud, machine learning, and AI through Dicoding programmes with Google Cloud and Microsoft.",
        deliverables: [
          "Google Cloud Arcade facilitation, Jul 2025 to present",
          "ElevAIte with Dicoding, AI and data engineering, Jan to Jun 2025",
        ],
        tools: ["Python", "Java", "Google Cloud"],
      },
    ],
  },
  contact: {
    sectionIndex: "04 / CONTACT",
    heading: "Get in touch",
    lead: "I am always open to discussing new opportunities, collaborations, or just having a chat about technology.",
    email: "fazaalbanna0410@gmail.com",
    workingNotes: "Based in Jakarta, Indonesia. Usually responds within 24 hours. Open to opportunities.",
    draftNotice:
      "This form sends your message to fazaalbanna0410@gmail.com. It does not open your email app.",
    subjectPresets: [
      "General inquiry",
      "Collaboration",
      "Discuss NimeNime Hub",
      "Discuss Knight of the Night",
      "Discuss Smol Maiden",
      "Discuss Epic Selfbot",
      "Discuss this portfolio",
    ],
    socials: [
      { name: "LinkedIn", url: "https://www.linkedin.com/in/faza-al-banna", brand: "linkedin" },
      { name: "GitHub", url: "https://github.com/Frsxk", brand: "github" },
      { name: "Instagram", url: "https://instagram.com/faza_0810", brand: "instagram" },
      { name: "Discord", url: "https://discord.com/users/543313602942337035", brand: "discord" },
    ],
  },
  footer: {
    colophon: "Muhammad Faza Al-Banna, Information Systems student at University of Indonesia.",
    stackSummary: "React · TypeScript · Vite · Tailwind CSS · Material 3 Expressive",
    editionNote: "Single-page portfolio. Five projects. More to come.",
    thirdPartyAttribution:
      "Built with shadcn M3E (MIT). Google Material 3 shape outlines and Material Color Utilities (Apache 2.0). Roboto Flex and JetBrains Mono (OFL 1.1).",
    cvUrl:
      "https://docs.google.com/document/d/1acOrOqFPzBbbeMlfsPSdFH-n_0Dg4jNW/edit?usp=sharing&ouid=106393277389568316566&rtpof=true&sd=true",
  },
}

export function getFeaturedStudy(): ProjectStudy {
  return studies[0]
}

export function getSupportingStudies(): readonly ProjectStudy[] {
  return studies.filter((study) => !study.featured)
}

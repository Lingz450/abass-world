// Single source of truth for everything shown in the 3D world + its panels.
// Pulled from Abass's CV, GitHub (Lingz450), and live sites.

export type ZoneId = "about" | "projects" | "career" | "writing" | "contact";

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  tagline: string;
  bio: string[];
  stats: { k: string; v: string }[];
}

export const profile: Profile = {
  name: "Abass Ibrahim",
  role: "Full-Stack Developer · IT Specialist",
  location: "Lagos, Nigeria",
  email: "abassibrahim591@gmail.com",
  tagline: "I build sharp, reliable web experiences — and worlds like this one.",
  bio: [
    "Self-taught full-stack developer with 3+ years shipping production web apps across fintech, e-commerce, edtech, AI, and marketplaces — fourteen of them live right now.",
    "By day I keep critical systems running as an IT Support Specialist across two Oil & Gas companies in Lagos, and I build for organisations from enterprise mentorship programmes to nonprofits. That wires me for uptime, clarity, and calm systems thinking.",
    "600+ commits to my own projects in the last year, a 500+ member trading community I built from zero, and a habit of turning ambitious ideas into things that actually ship.",
  ],
  stats: [
    { k: "3+", v: "Years" },
    { k: "14", v: "Live apps" },
    { k: "500+", v: "Community" },
    { k: "600+", v: "Commits / yr" },
  ],
};

export interface Project {
  n: string;
  title: string;
  domain: string;
  year: string;
  blurb: string;
  tags: string[];
  live: string;
  code: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    n: "01",
    title: "The Thesis Desk",
    domain: "Fintech / SaaS",
    year: "2025",
    featured: true,
    blurb:
      "A full-stack crypto trading command center for my 500+ member community. Live price feeds (BTC/ETH/SOL/BNB/XRP), P&L tracking, signal review, daily journaling with streak accountability, weekly discipline scoring, a calculator suite, and role-based admin.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Real-time"],
    live: "https://thethesisdesk.xyz/",
    code: "https://github.com/Idansss/Ghost-Trading-Academy",
  },
  {
    n: "02",
    title: "The Helping Tribe Academy",
    domain: "Education",
    year: "2025",
    blurb:
      "A complete school management platform for a Counselling & Positive Psychology program. Three role-based portals (Student, Facilitator, Admin) with separate matric-number and email auth flows, plus a public application form.",
    tags: ["Next.js", "TypeScript", "Multi-role Auth"],
    live: "https://helpingtribeacademy.com/",
    code: "https://github.com/Idansss/Helping-Tribe",
  },
  {
    n: "03",
    title: "Wearables Atelier",
    domain: "E-Commerce",
    year: "2025",
    blurb:
      "An editorial e-commerce platform for a premium Nigerian womenswear brand. Multi-category navigation, ready-to-wear and custom-order flows, wholesale support, and a live 'Now Trending' module — mobile-first with magazine-grade design.",
    tags: ["Next.js", "TypeScript", "Editorial UI"],
    live: "https://wearables-atelier.vercel.app/",
    code: "https://github.com/Idansss/Wearables-Atelier",
  },
  {
    n: "04",
    title: "Fàdè — 9thluxe",
    domain: "E-Commerce",
    year: "2024",
    blurb:
      "A slow-luxury perfume storefront: curated collections, drops, an editorial journal, persistent cart, wishlist, and full dark/light mode. Clean typography and a calm interaction model, built mobile-first.",
    tags: ["Next.js", "TypeScript", "Shadcn UI"],
    live: "https://9thluxe-store-two.vercel.app/",
    code: "https://github.com/Idansss/9thluxe-store",
  },
  {
    n: "05",
    title: "Aureo",
    domain: "Marketplace",
    year: "2024",
    blurb:
      "A trust-first hiring marketplace where candidates build verified profiles with trust scores and skill listings while employers post transparent opportunities. Built on the idea that hiring should reward proof, not noise.",
    tags: ["Next.js", "TypeScript", "Marketplace"],
    live: "https://aureeo.netlify.app/",
    code: "https://github.com/Idansss/Aureo",
  },
  {
    n: "06",
    title: "Atlas HR",
    domain: "HR Tech / SaaS",
    year: "2025",
    blurb:
      "A global HR SaaS for cross-border teams (NG/IN/UK/US): an AI Compliance Sandbox that answers HR questions and builds workflows, a per-country cost & risk calculator, automated onboarding/termination, and country-aware document generation.",
    tags: ["Next.js", "TypeScript", "AI", "SaaS"],
    live: "https://atlas-hr-fq24.vercel.app/",
    code: "https://github.com/Idansss/Atlas-HR",
  },
  {
    n: "07",
    title: "AirtimeVault",
    domain: "Fintech",
    year: "2025",
    blurb:
      "A Nigerian fintech that converts MTN/Airtel/Glo/9mobile airtime to wallet funds in under 30 minutes: tiered rates, bill payments, P2P transfers, a virtual Naira card, referral bonuses, KYC, and 24/7 fraud monitoring.",
    tags: ["Next.js", "TypeScript", "Wallet"],
    live: "https://airtime-vault-plhc.vercel.app/",
    code: "https://github.com/Idansss/AirtimeVault",
  },
  {
    n: "08",
    title: "Dangote Mentorship Portal",
    domain: "EdTech / Enterprise",
    year: "2026",
    blurb:
      "A professional mentorship platform connecting experienced mentors with emerging talent through a structured 9-step programme — personalised career development, milestone tracking, and full bilingual support (English & French). Built for an enterprise mentorship initiative.",
    tags: ["Next.js", "TypeScript", "i18n", "Enterprise"],
    live: "https://dangote-mentorship-portal.vercel.app/",
    code: "https://github.com/Idansss/dangote-mentorship-portal",
  },
  {
    n: "09",
    title: "Maxx Engage",
    domain: "Agency / Studio",
    year: "2026",
    blurb:
      "The studio site for a 3-person Lagos web development team building production-ready websites, web apps, and data tools for clients globally — full-stack engineering, e-commerce, dashboards, and UI/UX, from discovery through post-launch support.",
    tags: ["Next.js", "TypeScript", "Studio"],
    live: "https://maxx-engage.vercel.app/",
    code: "https://github.com/Idansss/Maxx-Engage",
  },
  {
    n: "10",
    title: "ChopFast",
    domain: "Food Delivery",
    year: "2026",
    blurb:
      "An African food delivery platform spanning 8 cities across Nigeria, Ghana, and Kenya — 200+ restaurants, jollof to suya to shawarma, ~32-minute average delivery, secure payments, and live order tracking.",
    tags: ["Next.js", "TypeScript", "Marketplace"],
    live: "https://chop-fast.vercel.app/",
    code: "https://github.com/Idansss/ChopFast",
  },
  {
    n: "11",
    title: "Second Brain",
    domain: "AI / Productivity",
    year: "2026",
    blurb:
      "An AI-enhanced knowledge workspace: instant note capture, AI-powered search and smart summaries, automatic task extraction, and a knowledge graph that connects related ideas so your notes think with you.",
    tags: ["Next.js", "TypeScript", "AI"],
    live: "https://second-brain-web-liard.vercel.app/",
    code: "https://github.com/Idansss/Second-Brain",
  },
  {
    n: "12",
    title: "IJOBA 606",
    domain: "Fintech / EdTech",
    year: "2026",
    blurb:
      "A Nigerian tax education platform that demystifies PAYE taxation — interactive quizzes with badges and leaderboards, a clean tax estimator, community forums, and access to verified tax consultants.",
    tags: ["Next.js", "TypeScript", "Gamification"],
    live: "https://ijoba606.vercel.app/",
    code: "https://github.com/Idansss/ijoba606",
  },
  {
    n: "13",
    title: "Kickoff",
    domain: "Social / Sports",
    year: "2026",
    blurb:
      "A football social network — match discussions, fan communities, and social features built around the beautiful game.",
    tags: ["Next.js", "TypeScript", "Social"],
    live: "https://kickoff-omega.vercel.app/",
    code: "https://github.com/Idansss/Kickoff",
  },
  {
    n: "14",
    title: "Blessing Movement",
    domain: "Nonprofit",
    year: "2026",
    blurb:
      "The digital home of a Christian nonprofit coordinating outreach at scale — medical screenings, food distribution, worship events, and volunteer & donation flows for a global community.",
    tags: ["Next.js", "TypeScript", "Nonprofit"],
    live: "https://blessing-movement.vercel.app/",
    code: "https://github.com/Idansss/Blessing-Movement",
  },
];

export interface Job {
  role: string;
  org: string;
  period: string;
  location: string;
  points: string[];
}

export const career: Job[] = [
  {
    role: "IT Officer",
    org: "Metropole Petroleum",
    period: "2024 — Present",
    location: "Lagos, Nigeria",
    points: [
      "Manage day-to-day IT operations, keeping business-critical systems online.",
      "Resolve hardware, network, and software incidents fast, minimising downtime.",
      "Maintain user accounts, devices, and access controls for secure workflows.",
    ],
  },
  {
    role: "IT Assistant",
    org: "Bono Energy Group",
    period: "2024 — Present",
    location: "Lagos · Concurrent role",
    points: [
      "Support IT infrastructure, end-user devices, and software installations.",
      "Handle system maintenance, diagnostics, and staff technical issues.",
    ],
  },
  {
    role: "Independent Web Developer",
    org: "Self-Taught & Freelance",
    period: "2022 — Present",
    location: "Remote · Lagos",
    points: [
      "Designed, built, and shipped fourteen live production web apps — including platforms for an enterprise mentorship programme and a nonprofit.",
      "Full-stack across React, Next.js, TypeScript, Node, Postgres, Prisma, Supabase.",
      "Built Web3 tooling and automation bots; deploy on Vercel & Netlify.",
    ],
  },
  {
    role: "Founder & Crypto Educator",
    org: "Independent",
    period: "2021 — Present",
    location: "Online · 500+ members",
    points: [
      "Founded and grew a 500+ member crypto & Web3 community.",
      "Designed trading curricula, mentorship, and educational content.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Shadcn UI"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs"] },
  { group: "Data", items: ["PostgreSQL", "Prisma", "MongoDB", "Supabase", "Firebase"] },
  { group: "Tooling", items: ["Git", "Vercel", "Netlify", "Figma"] },
  { group: "Other", items: ["Web3", "Bots", "IT Support", "Networking"] },
];

export interface WritingLink {
  label: string;
  handle: string;
  blurb: string;
  href: string;
}

export const writing: WritingLink[] = [
  {
    label: "Hashnode",
    handle: "@ghost69",
    blurb: "Frontend patterns, debugging stories, notes from real builds.",
    href: "https://hashnode.com/@ghost69",
  },
  {
    label: "Medium",
    handle: "@Ghost69",
    blurb: "Long-form reflections on craft, UI decisions, and shipping clean work.",
    href: "https://medium.com/@Ghost69",
  },
  {
    label: "GitHub",
    handle: "Lingz450",
    blurb: "Repositories, experiments, and shipped work — full-stack to automation.",
    href: "https://github.com/Lingz450",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/Lingz450" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abass-ibrahim-devv" },
  { label: "Hashnode", href: "https://hashnode.com/@ghost69" },
  { label: "Medium", href: "https://medium.com/@Ghost69" },
];

export interface ZoneMeta {
  id: ZoneId;
  label: string;
  blurb: string;
  // Camera vantage when this zone is focused: [camX,camY,camZ] and look-at target.
  cam: [number, number, number];
  target: [number, number, number];
}

export const zones: ZoneMeta[] = [
  {
    id: "about",
    label: "The Hub",
    blurb: "Who I am",
    cam: [0, 6.5, 12],
    target: [0, 1.6, 0],
  },
  {
    id: "projects",
    label: "Projects",
    blurb: "Fourteen shipped products",
    cam: [-5.5, 6, 3.5],
    target: [-7.5, 1.6, -5.5],
  },
  {
    id: "career",
    label: "Career",
    blurb: "Where I've worked",
    cam: [9.5, 8.5, 2.5],
    target: [7, 3, -6],
  },
  {
    id: "writing",
    label: "Writing",
    blurb: "Notes on the craft",
    cam: [11, 5.5, 9.5],
    target: [9, 1.4, 3],
  },
  {
    id: "contact",
    label: "Contact",
    blurb: "Let's build something",
    cam: [8, 5.5, 14.5],
    target: [6.5, 1.2, 8],
  },
];

import {
  profile,
  projects,
  career,
  skills,
  writing,
  socials,
  type ZoneId,
} from "@/lib/content";

export interface GuideReply {
  text: string;
  openZone?: ZoneId;
  links?: { label: string; href: string }[];
}

// Word-boundary matching so "hire" doesn't trigger the "hi" greeting, etc.
const has = (q: string, ...words: string[]) =>
  words.some((w) =>
    new RegExp(`(^|[^a-z])${w.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(q),
  );

/**
 * A lightweight, offline "AI guide". It classifies the question by intent and
 * answers from Abass's real data. No external API key required — deterministic,
 * private, and free. (Easy to swap for an LLM endpoint later.)
 */
export function answerQuestion(raw: string): GuideReply {
  const q = raw.toLowerCase().trim();

  if (!q) {
    return { text: "Ask me anything about Abass — his projects, experience, stack, or how to reach him." };
  }

  // Greeting — only when the message is just a greeting, not part of a longer question.
  if (q.length < 12 && has(q, "hi", "hello", "hey", "yo", "sup")) {
    return {
      text: `Hey! I'm Abass's guide. He's a ${profile.role} in ${profile.location}. Try asking about his projects, experience, tech stack, or how to hire him.`,
    };
  }

  // Contact / hire
  if (has(q, "hire", "contact", "email", "reach", "available", "work with", "get in touch", "message")) {
    return {
      text: `Abass is open to remote roles globally. Email him at ${profile.email}, or open the Contact zone to grab his socials and CV.`,
      openZone: "contact",
      links: socials,
    };
  }

  // Skills / stack
  if (has(q, "skill", "stack", "tech", "language", "framework", "tool", "database", "backend", "frontend")) {
    const flat = skills.map((s) => `${s.group}: ${s.items.join(", ")}`).join(" · ");
    return {
      text: `Abass works full-stack. ${flat}. He leans frontend but is comfortable across the whole stack.`,
      openZone: "about",
    };
  }

  // Experience / career / job
  if (has(q, "experience", "career", "job", "work", "role", "it support", "oil", "gas", "employ")) {
    const cur = career[0];
    return {
      text: `He runs two concurrent IT roles in Oil & Gas (${career[0].org} & ${career[1].org}) while shipping products as an independent developer, and founded a 500+ member trading community. Current: ${cur.role} at ${cur.org} (${cur.period}). Open the Career zone for the full timeline.`,
      openZone: "career",
    };
  }

  // Community / crypto / trading
  if (has(q, "community", "crypto", "trading", "trade", "web3", "founder")) {
    return {
      text: `Abass founded and grew a 500+ member crypto trading community, and built The Thesis Desk — a full trading command center — for it. He teaches Web3 fundamentals and risk management.`,
      openZone: "projects",
      links: [{ label: "The Thesis Desk", href: projects[0].live }],
    };
  }

  // A specific project by name
  const named = projects.find((p) =>
    q.includes(p.title.toLowerCase().split(" ")[0]) ||
    (p.title.toLowerCase().includes("thesis") && has(q, "thesis", "desk")) ||
    (p.title.toLowerCase().includes("atlas") && q.includes("atlas")) ||
    (p.title.toLowerCase().includes("airtime") && q.includes("airtime")) ||
    (p.title.toLowerCase().includes("aureo") && q.includes("aureo")),
  );
  if (named) {
    return {
      text: `${named.title} (${named.domain}, ${named.year}) — ${named.blurb}`,
      openZone: "projects",
      links: [
        { label: "Live", href: named.live },
        { label: "Code", href: named.code },
      ],
    };
  }

  // Projects in general / best / count
  if (has(q, "project", "build", "built", "ship", "app", "product", "portfolio", "best", "made")) {
    const highlights = projects
      .slice(0, 6)
      .map((p) => p.title)
      .join(", ");
    return {
      text: `Abass has shipped ${projects.length} live production apps — including ${highlights}, and more. They span fintech, e-commerce, edtech, AI, and enterprise work. Open the Projects zone to browse all of them with live + code links.`,
      openZone: "projects",
    };
  }

  // Writing / blog
  if (has(q, "writing", "write", "blog", "article", "medium", "hashnode", "post")) {
    return {
      text: `He writes about the craft on Hashnode (@ghost69) and Medium (@Ghost69) — frontend patterns, debugging stories, and lessons from real builds.`,
      openZone: "writing",
      links: writing.map((w) => ({ label: w.label, href: w.href })),
    };
  }

  // Location
  if (has(q, "where", "location", "based", "lagos", "nigeria", "remote")) {
    return {
      text: `Abass is based in ${profile.location}, and open to remote roles globally.`,
    };
  }

  // Who / about
  if (has(q, "who", "about", "yourself", "bio", "background", "story", "abass")) {
    return { text: profile.bio.join(" "), openZone: "about" };
  }

  // How was this site built
  if (has(q, "site", "website", "3d", "how did you", "made this", "three", "blender", "game")) {
    return {
      text: `This whole world is handcrafted in code — React Three Fiber + three.js, no stock 3D assets. Every building is a portfolio section. It's Abass showing, not telling, that he builds interactive web experiences.`,
    };
  }

  // Fallback
  return {
    text: `I can tell you about Abass's projects, experience, tech stack, writing, or how to hire him. Try: "What has he built?", "What's his stack?", or "How do I contact him?"`,
  };
}

export const SUGGESTED = [
  "What has he built?",
  "What's his tech stack?",
  "Tell me about his experience",
  "How do I hire him?",
];

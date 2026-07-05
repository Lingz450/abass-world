"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import {
  profile,
  projects,
  career,
  skills,
  writing,
  socials,
  zones,
} from "@/lib/content";
import type { ZoneId } from "@/lib/content";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[color:var(--ui-muted)]">
      {children}
    </span>
  );
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded border border-white/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white/90 transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
    >
      {children} <span aria-hidden>↗</span>
    </a>
  );
}

function AboutBody() {
  return (
    <div className="space-y-5">
      {profile.bio.map((p, i) => (
        <p key={i} className="text-[13.5px] leading-7 text-white/75">
          {p}
        </p>
      ))}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {profile.stats.map((s) => (
          <div key={s.v} className="rounded-lg border border-white/10 bg-white/5 px-3 py-3">
            <div className="font-display text-2xl font-bold text-white">{s.k}</div>
            <div className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-[color:var(--ui-muted)]">
              {s.v}
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-3 pt-1">
        {skills.map((g) => (
          <div key={g.group}>
            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-[color:var(--accent)]">
              {g.group}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <Chip key={it}>{it}</Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsBody() {
  return (
    <div className="space-y-4">
      {projects.map((p) => (
        <div
          key={p.n}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/20"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--ui-muted)]">
              {p.n} · {p.domain} · {p.year}
            </div>
            {p.featured ? (
              <span className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--accent)]">
                ★ Featured
              </span>
            ) : null}
          </div>
          <h4 className="mt-1.5 font-display text-lg font-semibold text-white">{p.title}</h4>
          <p className="mt-1.5 text-[12.5px] leading-6 text-white/65">{p.blurb}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <ExtLink href={p.live}>Live</ExtLink>
            <ExtLink href={p.code}>Code</ExtLink>
          </div>
        </div>
      ))}
    </div>
  );
}

function CareerBody() {
  return (
    <div className="space-y-5">
      {career.map((j) => (
        <div key={`${j.org}-${j.role}`} className="border-l border-white/12 pl-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--accent)]">
            {j.period}
          </div>
          <h4 className="mt-1 font-display text-base font-semibold text-white">
            {j.role} · <span className="text-white/70">{j.org}</span>
          </h4>
          <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--ui-muted)]">
            {j.location}
          </div>
          <ul className="mt-2 space-y-1.5">
            {j.points.map((pt, i) => (
              <li key={i} className="flex gap-2 text-[12.5px] leading-6 text-white/65">
                <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[color:var(--accent)]" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function WritingBody() {
  return (
    <div className="space-y-3">
      {writing.map((w) => (
        <a
          key={w.label}
          href={w.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[color:var(--accent)]"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-display text-base font-semibold text-white">{w.label}</h4>
            <span className="font-mono text-[11px] text-[color:var(--accent)]">{w.handle} ↗</span>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-6 text-white/65">{w.blurb}</p>
        </a>
      ))}
    </div>
  );
}

function ContactBody() {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="space-y-5">
      <p className="text-[13.5px] leading-7 text-white/75">
        Want an interface that feels premium, an implementation that holds up in production, or a
        calm teammate when it matters? Let&apos;s talk.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            } catch {
              setCopied(false);
            }
          }}
          className="rounded border border-white/15 px-3 py-2 font-mono text-[12px] text-white/90 transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
        >
          {copied ? "Copied ✓" : profile.email}
        </button>
        <ExtLink href="/Abass_Ibrahim_CV.pdf">Download CV</ExtLink>
      </div>
      <div className="flex flex-wrap gap-2">
        {socials.map((s) => (
          <ExtLink key={s.label} href={s.href}>
            {s.label}
          </ExtLink>
        ))}
      </div>
    </div>
  );
}

const bodies: Record<ZoneId, React.FC> = {
  about: AboutBody,
  projects: ProjectsBody,
  career: CareerBody,
  writing: WritingBody,
  contact: ContactBody,
};

export function ZonePanel() {
  const activeZone = useWorld((s) => s.activeZone);
  const setActiveZone = useWorld((s) => s.setActiveZone);
  const meta = zones.find((z) => z.id === activeZone);
  const Body = activeZone ? bodies[activeZone] : null;

  return (
    <AnimatePresence>
      {activeZone && meta && Body ? (
        <motion.aside
          key={activeZone}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="glass fixed left-4 top-4 z-[60] flex max-h-[calc(100dvh-2rem)] w-[min(92vw,420px)] flex-col rounded-2xl"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 pb-4 pt-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--accent)]">
                {meta.blurb}
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">{meta.label}</h3>
            </div>
            <button
              onClick={() => setActiveZone(null)}
              aria-label="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="overflow-y-auto px-6 py-5">
            <Body />
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

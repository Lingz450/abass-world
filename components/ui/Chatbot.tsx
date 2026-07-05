"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import { answerQuestion, SUGGESTED } from "@/lib/guide";
import { profile } from "@/lib/content";

interface Msg {
  from: "bot" | "you";
  text: string;
  links?: { label: string; href: string }[];
}

export function Chatbot() {
  const chatOpen = useWorld((s) => s.chatOpen);
  const toggleChat = useWorld((s) => s.toggleChat);
  const setActiveZone = useWorld((s) => s.setActiveZone);
  const [input, setInput] = React.useState("");
  const [msgs, setMsgs] = React.useState<Msg[]>([
    {
      from: "bot",
      text: `Hi! I'm ${profile.name.split(" ")[0]}'s guide. Ask me anything about his work, or tap a suggestion below.`,
    },
  ]);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, chatOpen]);

  const send = (q: string) => {
    const text = q.trim();
    if (!text) return;
    const reply = answerQuestion(text);
    setMsgs((m) => [
      ...m,
      { from: "you", text },
      { from: "bot", text: reply.text, links: reply.links },
    ]);
    setInput("");
    if (reply.openZone) {
      // Open the relevant zone shortly after replying.
      setTimeout(() => setActiveZone(reply.openZone!), 550);
    }
  };

  return (
    <AnimatePresence>
      {chatOpen ? (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="glass fixed bottom-20 right-4 z-[80] flex h-[min(70dvh,520px)] w-[min(92vw,380px)] flex-col rounded-2xl sm:bottom-4 sm:right-20"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full text-[14px]"
                style={{ background: "var(--accent)", color: "#0a0a0a" }}
              >
                ✦
              </span>
              <div>
                <div className="font-display text-[14px] font-semibold text-white">World Guide</div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[color:var(--accent)]">
                  ● online
                </div>
              </div>
            </div>
            <button
              onClick={() => toggleChat(false)}
              aria-label="Close guide"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "you" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className="max-w-[85%] rounded-2xl px-3.5 py-2 text-[12.5px] leading-6"
                  style={
                    m.from === "you"
                      ? { background: "var(--accent)", color: "#0a0a0a" }
                      : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.88)" }
                  }
                >
                  {m.text}
                  {m.links && m.links.length ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded border border-black/20 bg-black/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                          style={{ color: m.from === "you" ? "#0a0a0a" : "var(--accent)" }}
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {msgs.length <= 1 ? (
            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[10.5px] text-white/70 transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Abass…"
              className="flex-1 rounded-lg border border-white/12 bg-white/5 px-3 py-2 font-mono text-[12.5px] text-white outline-none placeholder:text-white/35 focus:border-[color:var(--accent)]"
            />
            <button
              type="submit"
              aria-label="Send"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[15px] text-[#0a0a0a]"
              style={{ background: "var(--accent)" }}
            >
              →
            </button>
          </form>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

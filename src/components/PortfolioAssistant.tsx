"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquareText, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  answerPortfolioQuestion,
  SUGGESTED_PROMPTS,
  type AssistantReply,
} from "@/lib/assistant";
import { useShell } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  links?: AssistantReply["links"];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "intro",
  role: "assistant",
  text: "Ask me about Smit's projects (Khaata, Uncertain Grid Restoration, VeriX AI, CrashSense), academic record at CHARUSAT, skills, or research focus. Every answer is grounded strictly in verified portfolio data.",
};

export function PortfolioAssistant() {
  const {
    isAssistantOpen,
    setAssistantOpen,
    openAssistant,
    pendingAssistantQuery,
    clearPendingQuery,
  } = useShell();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  function submitQuestion(raw: string) {
    const clean = raw.trim();
    if (!clean) return;
    const reply = answerPortfolioQuestion(clean);
    const stamp = `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, role: "user", text: clean },
      { id: `a-${stamp}`, role: "assistant", text: reply.answer, links: reply.links },
    ]);
    setDraft("");
  }

  useEffect(() => {
    if (isAssistantOpen && pendingAssistantQuery) {
      submitQuestion(pendingAssistantQuery);
      clearPendingQuery();
    }
  }, [isAssistantOpen, pendingAssistantQuery, clearPendingQuery]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAssistantOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => openAssistant()}
        aria-label="Open portfolio assistant"
        className="fixed right-5 bottom-5 z-20 inline-flex h-10 cursor-pointer items-center gap-2 rounded-[2px] border border-line-strong bg-surface px-3.5 text-[12px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <MessageSquareText className="h-4 w-4 text-accent" strokeWidth={1.6} aria-hidden="true" />
        <span className="hidden sm:inline">Ask portfolio</span>
      </button>

      <AnimatePresence>
        {isAssistantOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio assistant"
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              onClick={() => setAssistantOpen(false)}
              className="fixed inset-0 bg-ink/30"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-line-strong bg-surface"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <h2 className="font-heading text-xl tracking-tight text-ink">
                    Portfolio Assistant
                  </h2>
                  <p className="font-mono text-[11px] text-ink-muted">
                    Grounded in verified site & GitHub data
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(false)}
                  aria-label="Close assistant"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-line text-ink-secondary hover:border-line-strong hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5" aria-live="polite">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "rounded-[6px] border px-4 py-3 text-[14px] leading-relaxed",
                      msg.role === "user"
                        ? "ml-8 border-accent/30 bg-accent-soft text-ink"
                        : "mr-4 border-line bg-canvas text-ink-secondary"
                    )}
                  >
                    <p className={msg.role === "assistant" ? "text-ink" : undefined}>
                      {msg.text}
                    </p>
                    {msg.links && msg.links.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {msg.links.map((link) => {
                          const external = link.href.startsWith("http");
                          if (external) {
                            return (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-[4px] border border-line-strong bg-surface px-2.5 py-1 text-[12px] font-medium text-accent transition-colors hover:bg-accent-soft"
                              >
                                {link.label}
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            );
                          }
                          return (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setAssistantOpen(false)}
                              className="inline-flex items-center gap-1 rounded-[4px] border border-line-strong bg-surface px-2.5 py-1 text-[12px] font-medium text-accent transition-colors hover:bg-accent-soft"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                ))}
                <div ref={endRef} />
              </div>

              <div className="border-t border-line px-5 py-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => submitQuestion(prompt)}
                      className="cursor-pointer rounded-[4px] border border-line bg-canvas px-2.5 py-1 text-[12px] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitQuestion(draft);
                  }}
                  className="flex items-center gap-2"
                >
                  <label htmlFor="assistant-input" className="sr-only">
                    Ask a question about Smit Patel
                  </label>
                  <input
                    id="assistant-input"
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Ask about Khaata, research, CGPA..."
                    className="h-10 min-w-0 flex-1 rounded-[4px] border border-line-strong bg-canvas px-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send question"
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[4px] bg-accent text-accent-ink transition-colors hover:bg-accent-hover"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </form>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

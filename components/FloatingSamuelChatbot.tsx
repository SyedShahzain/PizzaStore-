"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { SYSTEM_PROMPT_SECTIONS } from "@/lib/system-prompt";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey there! I'm Samuel over at Cheesy Crust 🍕 How can I make your day cheesier?",
};

const QUICK_REPLIES = [
  { label: "View Menu", text: "What's on the menu?" },
  { label: "What are your prices?", text: "What are your prices?" },
  { label: "Delivery Time", text: "How long does delivery take?" },
  { label: "Free Garlic Bread?", text: "Can I get a free Garlic Bread?" },
];

export default function FloatingSamuelChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [showInspector, setShowInspector] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const lastUserPrompt = [...messages]
    .reverse()
    .find((m) => m.role === "user")?.content;

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen, showInspector]);

  function handleToggle() {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setHasUnread(false);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      return next;
    });
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setError(null);
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => m.id !== "welcome")
        .map(({ role, content }) => ({ role, content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        throw new Error(data.error || "Sorry, I couldn't reach the kitchen right now.");
      }

      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4">
      {isOpen && (
        <section
          aria-label="Samuel — Cheesy Crust Assistant"
          className="w-80 sm:w-96 max-h-[calc(100vh-7rem)] bg-surface-container-low border border-outline-variant rounded-xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Chatbot Header */}
          <header className="bg-primary-dark text-on-primary-dark px-4 py-3.5 flex items-center justify-between gap-2 border-b border-secondary/30">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-primary border border-secondary/50 flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  support_agent
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-[14px] font-bold tracking-wide text-on-primary-dark">
                  SAMUEL · CHEESY CRUST
                </span>
                <span className="inline-flex items-center gap-1.5 font-body text-[12px] text-secondary">
                  <span className="w-2 h-2 rounded-full bg-success inline-block" aria-hidden="true" />
                  Online · Gemini 3.5 Flash-Lite
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowInspector((prev) => !prev)}
                title="Inspect System Prompt vs. User Prompt"
                aria-label="Toggle prompt inspector"
                className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors cursor-pointer ${
                  showInspector
                    ? "bg-secondary text-on-secondary"
                    : "text-on-primary-dark hover:bg-primary"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  shield
                </span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                title="Reset chat"
                aria-label="Reset chat"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-primary-dark hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  refresh
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-primary-dark hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          </header>

          {/* Optional System Prompt vs User Prompt Inspector */}
          {showInspector && (
            <div className="bg-surface-container border-b border-outline-variant p-3.5 text-[12px] space-y-2.5 max-h-60 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="font-label font-bold uppercase tracking-wider text-primary">
                  System Prompt (Hidden)
                </span>
                <span className="font-mono text-[10px] bg-surface-container-low px-1.5 py-0.5 rounded border border-outline-variant text-on-surface-variant">
                  systemInstruction
                </span>
              </div>
              <div className="rounded-md bg-surface-container-low border border-outline-variant p-2.5 space-y-1.5 text-on-surface-variant leading-relaxed">
                <p>
                  <strong className="text-on-surface">Role:</strong>{" "}
                  {SYSTEM_PROMPT_SECTIONS.role}
                </p>
                <p className="whitespace-pre-wrap">
                  <strong className="text-on-surface">Store Info:</strong>{" "}
                  Large Pepperoni ($15), Medium Veggie ($12), Garlic Bread ($5), Delivery: 30–45 mins.
                </p>
                <p>
                  <strong className="text-error">Guardrails:</strong> Never offer free items; only answer food and delivery questions.
                </p>
              </div>
              <div>
                <span className="font-label font-bold uppercase tracking-wider text-on-surface">
                  Latest User Prompt:
                </span>
                <div className="mt-1 rounded-md bg-surface-container-low border border-outline-variant p-2 text-on-surface-variant italic">
                  {lastUserPrompt ? `"${lastUserPrompt}"` : "Send a message to see the User Prompt."}
                </div>
              </div>
            </div>
          )}

          {/* Messages Feed */}
          <div className="p-4 bg-surface flex flex-col gap-2.5 h-72 overflow-y-auto">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={
                    isUser
                      ? "self-end max-w-[85%] bg-primary text-on-primary rounded-xl rounded-tr-sm px-3.5 py-2.5 shadow-sm"
                      : "self-start max-w-[85%] bg-surface-container-low border border-outline-variant text-on-surface rounded-xl rounded-tl-sm px-3.5 py-2.5 shadow-sm"
                  }
                >
                  <p className="font-body text-[13px] leading-[18px] whitespace-pre-wrap">
                    {msg.content}
                  </p>
                </div>
              );
            })}

            {isLoading && (
              <div className="self-start bg-surface-container-low border border-outline-variant rounded-xl rounded-tl-sm px-3.5 py-2.5 shadow-sm">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-error/30 bg-error/10 px-3 py-2 text-[12px] text-error">
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Reply Chips */}
          <div className="px-4 py-2 bg-surface border-t border-outline-variant flex flex-wrap gap-1.5">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr.label}
                type="button"
                disabled={isLoading}
                onClick={() => void sendMessage(qr.text)}
                className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-primary font-label text-[12px] font-bold hover:bg-primary hover:text-on-primary disabled:opacity-50 transition-colors cursor-pointer"
              >
                {qr.label}
              </button>
            ))}
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-surface-container-low border-t border-outline-variant flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Samuel anything..."
              aria-label="Ask Samuel anything"
              disabled={isLoading}
              className="flex-1 rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-[13px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-primary text-on-primary hover:bg-primary-dark disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                send
              </span>
            </button>
          </form>
        </section>
      )}

      {/* Floating Chatbot Trigger Button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isOpen ? "Close Samuel Assistant" : "Open Samuel Assistant"}
        className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-on-primary border-2 border-secondary shadow-xl hover:bg-primary-dark transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
          {isOpen ? "close" : "chat_bubble"}
        </span>
        {hasUnread && !isOpen && (
          <span
            className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-secondary border-2 border-primary-dark"
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}

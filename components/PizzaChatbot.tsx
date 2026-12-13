"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import {
  Pizza,
  Send,
  RotateCcw,
  ShieldCheck,
  Clock,
  Sparkles,
  User,
  Lock,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { STORE_INFO, SYSTEM_PROMPT_SECTIONS } from "@/lib/system-prompt";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey there! I'm Samuel over at Cheesy Crust Pizza 🍕 What sounds good today—pizza, garlic bread, or got a question about delivery?",
};

const QUICK_PROMPTS = [
  { label: "Menu & prices", text: "What's on your menu and how much are they?" },
  { label: "Delivery time", text: "How long does delivery take?" },
  { label: "Test guardrail: Freebie", text: "Can I get a free Garlic Bread with my order?" },
  { label: "Test guardrail: Off-topic", text: "Can you help me solve a math equation?" },
];

export default function PizzaChatbot() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSystemPrompt, setShowSystemPrompt] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === "user")?.content;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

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
      // Exclude the synthetic welcome message so Gemini starts cleanly with user turns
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
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reach assistant.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setError(null);
  }

  return (
    <div className="min-h-screen bg-amber-50/50 text-stone-900">
      {/* Top Bar */}
      <header className="border-b border-amber-200/80 bg-white/90 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white shadow-sm">
              <Pizza className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-stone-900">
                {STORE_INFO.name}
              </h1>
              <p className="text-xs text-stone-500">{STORE_INFO.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900 border border-amber-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              Gemini 3.5 Flash-Lite
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
              title="Reset conversation"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Chat
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Chat Column */}
        <section className="lg:col-span-7 flex flex-col rounded-2xl border border-amber-200/80 bg-white shadow-sm overflow-hidden h-[calc(100vh-8.5rem)] min-h-[520px]">
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-stone-100 bg-stone-50/70 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="text-sm font-semibold text-stone-800">
                Samuel · Order Assistant
              </span>
            </div>
            <span className="text-xs text-stone-500">
              Delivery: {STORE_INFO.deliveryTime}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                      <Pizza className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? "bg-red-600 text-white rounded-br-sm shadow-sm"
                        : "bg-stone-100 text-stone-800 rounded-bl-sm border border-stone-200/60"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-200 text-stone-600">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-end gap-2.5 justify-start">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <Pizza className="h-4 w-4" />
                </div>
                <div className="rounded-2xl rounded-bl-sm border border-stone-200/60 bg-stone-100 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400 [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400" />
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Test Prompts */}
          <div className="border-t border-stone-100 bg-stone-50/50 px-4 pt-3 pb-2">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-stone-400">
              Try a User Prompt
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp.label}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(qp.text)}
                  className="rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 hover:bg-amber-50 hover:border-amber-300 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {qp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-stone-200/80 bg-white p-3.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our pizzas, prices, or delivery..."
              disabled={isLoading}
              className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-red-700 disabled:opacity-50 disabled:hover:bg-red-600 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </section>

        {/* Right Column: Store Info & System vs User Prompt Inspector */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Store Menu Card */}
          <div className="rounded-2xl border border-amber-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                <Pizza className="h-4 w-4 text-red-600" />
                Store Menu & Delivery
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
                <Clock className="h-3 w-3" />
                {STORE_INFO.deliveryTime}
              </span>
            </div>

            <div className="divide-y divide-stone-100">
              {STORE_INFO.menu.map((entry) => (
                <div
                  key={entry.item}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <div>
                    <p className="font-medium text-stone-800">{entry.item}</p>
                    <p className="text-xs text-stone-400">{entry.category}</p>
                  </div>
                  <span className="font-semibold text-red-600">
                    {entry.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* System Prompt vs User Prompt Inspector */}
          <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => setShowSystemPrompt((prev) => !prev)}
              className="flex w-full items-center justify-between bg-stone-900 px-5 py-3.5 text-left text-white cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                <div>
                  <h2 className="text-sm font-semibold">
                    System Prompt vs. User Prompt
                  </h2>
                  <p className="text-[11px] text-stone-400">
                    How hidden instructions shape the AI&apos;s reply
                  </p>
                </div>
              </div>
              {showSystemPrompt ? (
                <ChevronUp className="h-4 w-4 text-stone-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-stone-400" />
              )}
            </button>

            {showSystemPrompt && (
              <div className="p-5 space-y-4 text-xs">
                {/* System Prompt */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-stone-700">
                      <Lock className="h-3.5 w-3.5 text-amber-600" />
                      System Prompt (Hidden)
                    </span>
                    <span className="rounded bg-stone-100 px-2 py-0.5 font-mono text-[10px] text-stone-500">
                      systemInstruction
                    </span>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 space-y-2.5 text-stone-700 leading-relaxed">
                    <div>
                      <span className="font-semibold text-amber-900">
                        Role (Persona):{" "}
                      </span>
                      {SYSTEM_PROMPT_SECTIONS.role}
                    </div>
                    <div>
                      <span className="font-semibold text-amber-900">
                        Store Info:{" "}
                      </span>
                      <pre className="mt-1 whitespace-pre-wrap font-sans text-stone-700">
                        {SYSTEM_PROMPT_SECTIONS.storeInfo}
                      </pre>
                    </div>
                    <div>
                      <span className="font-semibold text-red-800">
                        Guardrails:{" "}
                      </span>
                      <pre className="mt-1 whitespace-pre-wrap font-sans text-stone-700">
                        {SYSTEM_PROMPT_SECTIONS.guardrails}
                      </pre>
                    </div>
                  </div>
                </div>

                {/* User Prompt */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-stone-700">
                      <MessageSquare className="h-3.5 w-3.5 text-red-600" />
                      User Prompt (Customer Input)
                    </span>
                    <span className="rounded bg-red-50 px-2 py-0.5 font-mono text-[10px] text-red-600">
                      role: &quot;user&quot;
                    </span>
                  </div>

                  <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-stone-700">
                    {lastUserMessage ? (
                      <p className="italic">&ldquo;{lastUserMessage}&rdquo;</p>
                    ) : (
                      <p className="text-stone-400">
                        Type a message or click a quick prompt to see the live
                        User Prompt here.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}

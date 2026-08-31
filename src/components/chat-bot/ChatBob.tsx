"use client";

import { FormEvent, useState } from "react";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
};

const initialMessages: Message[] = [
  {
    id: "welcome",
    sender: "bot",
    text: "Hi! I can help with care resources, local support options, and common questions.",
  },
];

export default function ChatBob() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!input.trim() || loading) return;

    const userText = input.trim();
    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: "user",
      text: userText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/chat-bot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: userText }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || "Unable to get a response right now.");
      }

      const botText = data?.message || "I’m here to help.";

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: "bot",
          text: botText,
        },
      ]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: "bot",
          text: "Sorry, I couldn’t answer that right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="faq" className="mx-auto w-full max-w-4xl px-6 pb-16">
      <div className="border-border bg-background overflow-hidden rounded-2xl border shadow-sm">
        <div className="border-border bg-surface flex items-center justify-between border-b px-5 py-4">
          <div>
            <p className="text-foreground text-sm font-semibold">Care Assistant</p>
            <p className="text-foreground/60 text-xs">Ask about support and services</p>
          </div>
          <span className="bg-accent-soft text-accent rounded-full px-2 py-1 text-[10px] font-medium">
            Online
          </span>
        </div>

        <div className="flex max-h-105 min-h-80 flex-col gap-3 overflow-y-auto px-5 py-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={message.sender === "user" ? "ml-auto max-w-[80%]" : "mr-auto max-w-[80%]"}
            >
              <div
                className={
                  message.sender === "user"
                    ? "bg-primary text-background rounded-2xl rounded-br-md px-4 py-2 text-sm"
                    : "bg-surface text-foreground rounded-2xl rounded-bl-md px-4 py-2 text-sm"
                }
              >
                {message.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="mr-auto max-w-[80%]">
              <div className="bg-surface text-foreground/70 rounded-2xl rounded-bl-md px-4 py-2 text-sm">
                Thinking...
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="border-error bg-error-surface text-error border-t px-5 py-3 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="border-border bg-background flex gap-3 border-t p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            className="border-border bg-surface text-foreground placeholder:text-muted focus:border-primary focus:ring-primary w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-1"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-primary text-background rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}

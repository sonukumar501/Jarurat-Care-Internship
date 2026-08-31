"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";

type Mode = "patient" | "volunteer";

type FormState = {
  name: string;
  email: string;
  contact: string;
  helpWith: string;
};

const ENDPOINTS: Record<Mode, string> = {
  patient: "/api/patient-support",
  volunteer: "/api/volunteer-support",
};

const initialForm: FormState = {
  name: "",
  email: "",
  contact: "",
  helpWith: "",
};

function Conversation() {
  const [mode, setMode] = useState<Mode>("patient");
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setStatus("idle");
    setErrorMsg("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.contact.trim() || !form.helpWith.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in all fields.");
      return;
    }

    const contact = form.contact.trim();
    if (!/^[6-9]\d{9}$/.test(contact)) {
      setStatus("error");
      setErrorMsg("Please enter a valid Indian mobile number.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const endpoint = ENDPOINTS[mode];
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          contact,
          helpWith: form.helpWith.trim(),
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || `Request failed with status ${res.status}`);
      }

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setStatus("error");
      setErrorMsg(message);
    }
  };

  return (
    <section className="bg-background text-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-16 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-display max-w-[48ch] text-3xl leading-tight font-semibold">
            Start a conversation
          </h2>

          <p className="text-foreground/70 mt-4 max-w-md text-base leading-6 text-pretty">
            Choose how you&apos;d like to connect. A real person reviews every message within two
            working days.
          </p>

          <div className="bg-surface mt-7 rounded-xl p-5">
            <h3 className="text-sm font-semibold">Where we help</h3>

            <ul className="text-foreground/70 mt-4 space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="bg-accent mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                <span>Free blood pressure &amp; diabetes checks</span>
              </li>

              <li className="flex gap-3">
                <span className="bg-accent mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                <span>Medication access &amp; transport</span>
              </li>

              <li className="flex gap-3">
                <span className="bg-accent mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                <span>Warm handoff to local doctors</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-8">
          <div className="border-border bg-background rounded-2xl border p-6 md:p-8">
            <div className="bg-surface flex gap-1 rounded-xl p-1">
              <button
                type="button"
                onClick={() => handleModeChange("patient")}
                className={
                  mode === "patient"
                    ? "bg-background text-primary flex-1 rounded-lg py-3 text-sm font-semibold shadow-sm"
                    : "text-foreground/60 hover:text-foreground flex-1 rounded-lg py-3 text-sm font-medium transition"
                }
              >
                Patient support
              </button>

              <button
                type="button"
                onClick={() => handleModeChange("volunteer")}
                className={
                  mode === "volunteer"
                    ? "bg-background text-primary flex-1 rounded-lg py-3 text-sm font-semibold shadow-sm"
                    : "text-foreground/60 hover:text-foreground flex-1 rounded-lg py-3 text-sm font-medium transition"
                }
              >
                Volunteer
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  Full name
                </label>

                <input
                  id="support"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Maya Okonkwo"
                  className="border-border bg-surface text-foreground placeholder:text-muted focus:border-primary focus:ring-primary mt-2 w-full rounded-lg border px-4 py-3 text-sm transition outline-none focus:ring-1"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="maya@email.com"
                  className="border-border bg-surface text-foreground placeholder:text-muted focus:border-primary focus:ring-primary mt-2 w-full rounded-lg border px-4 py-3 text-sm transition outline-none focus:ring-1"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact" className="text-sm font-medium">
                  Contact number
                </label>

                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="border-border bg-surface text-foreground placeholder:text-muted focus:border-primary focus:ring-primary mt-2 w-full rounded-lg border px-4 py-3 text-sm transition outline-none focus:ring-1"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="helpWith" className="text-sm font-medium">
                  {mode === "volunteer" ? "I'd like to help with" : "I'm reaching out about"}
                </label>

                <textarea
                  id="helpWith"
                  name="helpWith"
                  required
                  rows={5}
                  value={form.helpWith}
                  onChange={handleChange}
                  placeholder={
                    mode === "volunteer"
                      ? "I have weekend mornings free and can help with transport..."
                      : "Tell us a bit about what you need."
                  }
                  className="border-border bg-surface text-foreground placeholder:text-muted focus:border-primary focus:ring-primary mt-2 w-full resize-none rounded-lg border px-4 py-3 text-sm transition outline-none focus:ring-1"
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-foreground/50 text-xs">
                  Prefer a phone call? We&apos;re happy to do that.
                </span>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-primary text-background rounded-lg px-7 py-3 text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? "Sending..." : "Send message"}
                </button>
              </div>

              {status === "error" && (
                <div className="bg-error-surface text-error rounded-lg px-4 py-3 text-sm sm:col-span-2">
                  {errorMsg}
                </div>
              )}

              {status === "success" && (
                <div className="bg-surface text-accent rounded-lg px-4 py-3 text-sm sm:col-span-2">
                  Message sent successfully. We&apos;ll get back to you within two working days.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Conversation;

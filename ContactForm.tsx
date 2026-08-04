"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="card p-8">
        <p className="font-medium text-deep-green">
          Message sent — thanks for reaching out! We'll get back to you within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-8">
      <div>
        <label className="mb-2 block text-sm font-medium">Name</label>
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your name"
          className="w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-deep-green dark:border-white/15 dark:bg-[#1D2C22]"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium">Email</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@email.com"
          className="w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-deep-green dark:border-white/15 dark:bg-[#1D2C22]"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium">Message</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="How can we help?"
          className="w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-deep-green dark:border-white/15 dark:bg-[#1D2C22]"
        />
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-primary w-full justify-center">
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="text-center text-sm text-red-600">Something went wrong — please try again.</p>
      )}
    </form>
  );
}

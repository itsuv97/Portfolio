"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2, XCircle, Phone, Mail } from "lucide-react";
import CodePanel from "./CodePanel";
import { profile } from "@/data/resume";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Failed to send message.");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <CodePanel id="contact" filename="contact.js" lines={28}>
      <h2 className="font-mono text-2xl sm:text-3xl text-editor-text-bright mb-2">
        Contact<span className="text-accent-blue">.js</span>
      </h2>
      <p className="text-editor-text-dim mb-8 text-sm">
        node contact.js — open a socket, say hello.
      </p>

      <div className="grid md:grid-cols-5 gap-8">
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          className="md:col-span-3 rounded-lg border border-editor-border bg-editor-surface overflow-hidden"
        >
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-editor-border bg-editor-surface-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs font-mono text-editor-text-dim">terminal</span>
          </div>

          <div className="p-5 space-y-4 font-mono text-sm">
            {/* honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />

            <label className="block">
              <span className="text-accent-green">$</span> <span className="text-editor-text-dim">set name</span>
              <input
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="mt-1.5 w-full bg-editor-bg border border-editor-border rounded-md px-3 py-2 text-editor-text-bright placeholder:text-editor-text-dim/60 focus:border-accent-blue outline-none transition-colors"
              />
            </label>

            <label className="block">
              <span className="text-accent-green">$</span> <span className="text-editor-text-dim">set email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-1.5 w-full bg-editor-bg border border-editor-border rounded-md px-3 py-2 text-editor-text-bright placeholder:text-editor-text-dim/60 focus:border-accent-blue outline-none transition-colors"
              />
            </label>

            <label className="block">
              <span className="text-accent-green">$</span> <span className="text-editor-text-dim">set message</span>
              <textarea
                required
                minLength={10}
                maxLength={2000}
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What are we building?"
                className="mt-1.5 w-full resize-none bg-editor-bg border border-editor-border rounded-md px-3 py-2 text-editor-text-bright placeholder:text-editor-text-dim/60 focus:border-accent-blue outline-none transition-colors"
              />
            </label>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center gap-2 rounded-md bg-accent-blue text-editor-bg px-5 py-2.5 text-sm font-medium hover:brightness-110 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={16} />
              )}
              {status === "loading" ? "sending..." : "run send()"}
            </button>

            {status === "success" && (
              <p className="flex items-center gap-2 text-accent-green text-xs">
                <CheckCircle2 size={14} />
                Message sent — I&apos;ll reply on {profile.email} soon.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 text-[#ff8f8f] text-xs">
                <XCircle size={14} />
                {errorMsg}
              </p>
            )}
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="md:col-span-2 rounded-lg border border-editor-border bg-editor-surface p-5 font-mono text-sm space-y-4 h-fit"
        >
          <div className="text-editor-text-dim text-xs mb-2">// direct channels</div>
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 text-editor-text hover:text-accent-blue transition-colors"
          >
            <Mail size={15} />
            {profile.email}
          </a>
          <a
            href={`tel:+91${profile.phone}`}
            className="flex items-center gap-2 text-editor-text hover:text-accent-blue transition-colors"
          >
            <Phone size={15} />
            +91 {profile.phone}
          </a>
        </motion.div>
      </div>
    </CodePanel>
  );
}

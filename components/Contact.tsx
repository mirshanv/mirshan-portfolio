"use client";

import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./ui/Icons";

type Status = "idle" | "loading" | "success" | "error";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "LinkedIn", value: "Connect with me", href: site.links.linkedin, icon: LinkedinIcon },
  { label: "GitHub", value: "@mirshanv", href: site.links.github, icon: GithubIcon },
  { label: "WhatsApp", value: "Message me", href: site.links.whatsapp, icon: WhatsappIcon },
];

const field =
  "w-full rounded-xl border border-line bg-card-strong px-4 py-3 text-sm text-fg placeholder:text-muted/70 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    if (!endpoint) {
      // No form service configured: open the visitor's email app.
      const body = `${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something great"
        subtitle="Have an opportunity or a project in mind? I'd love to hear from you."
      />
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <ul className="space-y-4">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="glass group flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon width={22} height={22} size={22} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-widest text-muted">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass space-y-4 rounded-3xl p-6 sm:p-8" aria-busy={status === "loading"}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name
                <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={`${field} mt-2`} />
              </label>
            </div>
            <label className="block text-sm font-medium">
              Subject
              <input name="subject" type="text" required placeholder="What's this about?" className={`${field} mt-2`} />
            </label>
            <label className="block text-sm font-medium">
              Message
              <textarea name="message" required rows={5} placeholder="Tell me about your project or opportunity…" className={`${field} mt-2 resize-none`} />
            </label>

            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm">
              {status === "success" && (
                <span className="flex items-center gap-2 text-emerald-500">
                  <CheckCircle2 size={16} /> Thanks! Your message has been sent.
                </span>
              )}
              {status === "error" && (
                <span className="text-red-500">
                  Something went wrong. Please try again or email me at {site.email}.
                </span>
              )}
              {status === "idle" && !endpoint && (
                <span className="text-muted">Submitting opens your email app with the message pre-filled.</span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Mail, MapPin, Smartphone, Code2, Zap } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { GithubIcon } from "./ui/Icons";

const rotating = ["React Native apps", "Expo experiences", "Next.js websites", "REST API integrations"];

const headingWords = ["Hi,", "I'm", "Muhammed", "Mirshan."];

export default function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % rotating.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
      {/* Background effects */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-blob absolute -left-32 top-10 h-[460px] w-[460px] rounded-full blur-3xl" style={{ background: "var(--glow-a)" }} />
        <div className="animate-blob absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-full blur-3xl [animation-delay:-6s]" style={{ background: "var(--glow-b)" }} />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to new opportunities
            <span className="hidden items-center gap-1 sm:inline-flex">
              <span aria-hidden>·</span> <MapPin size={14} /> {site.location}
            </span>
          </motion.div>

          <h1 className="mt-7 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {headingWords.map((w, idx) => (
              <motion.span
                key={w}
                className={`mr-3 inline-block ${idx >= 2 ? "text-gradient" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 40, rotateX: -50 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.15 + idx * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-5 font-display text-xl font-medium text-fg/90 sm:text-2xl"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {site.title}
          </motion.p>

          <motion.div
            className="mt-3 flex h-8 items-center gap-2 font-mono text-sm text-muted sm:text-base"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            aria-hidden
          >
            <span className="text-primary">&gt;</span> building
            <span className="relative inline-block h-6 min-w-[22ch] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotating[i]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute left-0 whitespace-nowrap text-fg"
                >
                  {rotating[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
          >
            {site.intro}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <a href="#projects" className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition hover:scale-105">
              View My Work
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition hover:scale-105 hover:border-primary">
              <Mail size={18} /> Contact Me
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="glass grid h-12 w-12 place-items-center rounded-full transition hover:scale-110 hover:text-primary"
            >
              <GithubIcon width={22} height={22} />
            </a>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-none"
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass relative aspect-square overflow-hidden rounded-[2rem] p-3 shadow-2xl shadow-primary/10">
            <Image
              src="/images/hero-illustration.svg"
              alt="Illustration of a code editor next to a mobile app screen"
              width={560}
              height={560}
              priority
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
          </div>
          <div className="animate-float glass absolute -left-3 top-10 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium shadow-xl sm:-left-8">
            <Smartphone size={18} className="text-primary" /> React Native
          </div>
          <div className="animate-float-slow glass absolute -right-3 top-1/3 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium shadow-xl sm:-right-8">
            <Code2 size={18} className="text-secondary" /> TypeScript
          </div>
          <div className="animate-float glass absolute -bottom-4 left-10 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium shadow-xl [animation-delay:-3s]">
            <Zap size={18} className="text-primary" /> {site.experience} Experience
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { Cpu, Layers, Plug, Rocket, Smartphone, Users } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const focus = [
  { icon: Smartphone, title: "Mobile apps", text: "Cross-platform apps with React Native & Expo." },
  { icon: Layers, title: "Frontend engineering", text: "Clean, scalable React and Next.js interfaces." },
  { icon: Plug, title: "REST API integration", text: "Reliable data flow between apps and services." },
  { icon: Users, title: "CRM & HRM apps", text: "Business tools teams rely on every day." },
  { icon: Rocket, title: "Performance", text: "Profiling, debugging and optimizing for speed." },
  { icon: Cpu, title: "UI implementation", text: "Reusable, responsive and accessible components." },
];

const stats = [
  { value: "4+", label: "Years of experience" },
  { value: "3", label: "Featured applications" },
  { value: "10+", label: "Technologies" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="About me" title="Crafting apps people enjoy using" />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I&apos;m <strong className="text-fg">{site.name}</strong>, a developer from {site.location} with{" "}
            <strong className="text-fg">{site.experience} of professional experience</strong> building mobile and web
            applications. My work sits where clean engineering meets thoughtful design.
          </p>
          <p>
            I specialise in <strong className="text-fg">mobile application development</strong> with React Native and Expo,
            and in <strong className="text-fg">frontend engineering</strong> with React and Next.js. I enjoy turning complex
            business requirements — from CRM and HRM platforms to project management tools — into simple, fast and
            reliable products.
          </p>
          <p>
            I integrate REST APIs, implement polished UI, and care deeply about problem-solving and performance
            optimization, so every screen feels smooth and every release is something I&apos;m proud of.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-4">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <div className="text-gradient font-display text-3xl font-bold">{s.value}</div>
                <div className="mt-1 text-xs text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {focus.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="glass group h-full rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/60">
                <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <Icon size={20} />
                </span>
                <h3 className="font-display font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

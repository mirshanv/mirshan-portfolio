import { Layout, Server, Smartphone, Wrench } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const icons: Record<SkillCategory["icon"], typeof Layout> = {
  frontend: Layout,
  mobile: Smartphone,
  backend: Server,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        eyebrow="Technical skills"
        title="The toolkit behind my work"
        subtitle="Technologies I use to design, build and ship production-ready applications."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {skillCategories.map((cat, i) => {
          const Icon = icons[cat.icon];
          return (
            <Reveal key={cat.title} delay={i * 0.08}>
              <article className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1.5 hover:border-primary/60">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--glow-a)" }}
                />
                <div className="flex items-center gap-4">
                  <span className="btn-primary grid h-12 w-12 place-items-center rounded-2xl">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{cat.title}</h3>
                    <p className="text-sm text-muted">{cat.description}</p>
                  </div>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {cat.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-xl border border-line bg-card-strong px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

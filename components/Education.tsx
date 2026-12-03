import { GraduationCap } from "lucide-react";
import { education } from "@/data/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="Education" title="Academic background" />
      <div className="grid gap-5 md:grid-cols-3">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <div className="glass h-full rounded-3xl p-7 transition duration-300 hover:-translate-y-1.5 hover:border-primary/60">
              <span className="btn-primary mb-5 grid h-12 w-12 place-items-center rounded-2xl">
                <GraduationCap size={22} />
              </span>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">{e.level}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{e.degree}</h3>
              <p className="mt-1 text-muted">{e.institution}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

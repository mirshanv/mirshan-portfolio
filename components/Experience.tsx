import { Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "@/data/experience";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-5 py-24">
      <SectionHeading eyebrow="Experience" title="Where I've been building" />
      <ol className="relative ml-4 border-l border-line sm:ml-6">
        {experience.map((job) => (
          <li key={job.company} className="relative pl-8 sm:pl-12">
            <span className="btn-primary absolute -left-[22px] top-1 grid h-11 w-11 place-items-center rounded-full ring-8 ring-bg">
              <Briefcase size={18} />
            </span>
            <Reveal>
              <div className="glass rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{job.position}</h3>
                    <p className="text-gradient text-lg font-medium">{job.company}</p>
                  </div>
                  <span className="rounded-full border border-line px-4 py-1.5 font-mono text-sm text-muted">
                    {job.duration}
                  </span>
                </div>
                <p className="mt-4 text-muted">{job.summary}</p>
                <ul className="mt-5 space-y-3">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex gap-3 text-sm sm:text-base">
                      <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

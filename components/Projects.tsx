import { ExternalLink, Sparkles } from "lucide-react";
import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";
import { GithubIcon } from "./ui/Icons";

function LinkButton({
  href,
  label,
  icon,
  primary,
}: {
  href: string | null;
  label: string;
  icon: React.ReactNode;
  primary?: boolean;
}) {
  const base = "inline-flex flex-1 whitespace-nowrap items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition";
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link coming soon — add it in data/projects.ts"
        className={`${base} cursor-not-allowed border border-dashed border-line text-muted`}
      >
        {icon} {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${primary ? "btn-primary hover:scale-[1.03]" : "glass hover:border-primary hover:text-primary"}`}
    >
      {icon} {label}
    </a>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.1} className="h-full">
      <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-2 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
          <ul className="mt-4 space-y-1.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm">
                <Sparkles size={14} className="text-secondary" aria-hidden /> {h}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
          <div className="mt-auto flex gap-3 pt-6">
            <LinkButton href={p.liveUrl} label="Live Demo" icon={<ExternalLink size={16} />} primary />
            <LinkButton href={p.sourceUrl} label="Source Code" icon={<GithubIcon width={16} height={16} />} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        eyebrow="Featured projects"
        title="Products I've built"
        subtitle="A selection of business applications delivered with React Native and modern APIs."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}

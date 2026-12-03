import Reveal from "./Reveal";

type Props = { eyebrow: string; title: string; subtitle?: string };

export default function SectionHeading({ eyebrow, title, subtitle }: Props) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <span className="glass inline-block rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}

import { Mail } from "lucide-react";
import { site } from "@/data/site";
import BackToTop from "./BackToTop";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./ui/Icons";

const socials = [
  { label: "GitHub", href: site.links.github, icon: GithubIcon },
  { label: "LinkedIn", href: site.links.linkedin, icon: LinkedinIcon },
  { label: "WhatsApp", href: site.links.whatsapp, icon: WhatsappIcon },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg font-bold">{site.name}</p>
          <p className="text-sm text-muted">React Native Developer</p>
        </div>
        <ul className="flex items-center gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="glass grid h-10 w-10 place-items-center rounded-full transition hover:-translate-y-1 hover:text-primary"
              >
                <Icon width={18} height={18} />
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="glass grid h-10 w-10 place-items-center rounded-full transition hover:-translate-y-1 hover:text-primary"
            >
              <Mail size={18} />
            </a>
          </li>
        </ul>
        <BackToTop />
      </div>
      <p className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}

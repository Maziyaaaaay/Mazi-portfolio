import { Instagram, Linkedin } from "lucide-react";
import { SITE } from "@/lib/constants";

const SOCIALS = [
  { href: SITE.linkedin, label: "Mazin KP on LinkedIn", Icon: Linkedin },
  { href: SITE.instagram, label: "Mazin KP on Instagram", Icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="container-cine flex items-center justify-between py-6">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
          © 2026 {SITE.name} · mazinkp.in
        </p>
        <div className="flex items-center">
          {SOCIALS.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center text-muted transition-colors duration-300 hover:text-gold"
            >
              <Icon size={18} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { QoriMark } from "@/components/QoriMark";
import { SOCIALS } from "@/lib/profile";

// Qori first. `wide` links hide on phones, so a phone still gets a working
// nav (Products, Contact) instead of only the two social icons.
const LINKS = [
  { href: "/#products", label: "Products" },
  { href: "/#work", label: "Case studies", wide: true },
  { href: "/#about", label: "About", wide: true },
  { href: "/card", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="/" aria-label="Qori home" className="inline-flex">
          <QoriMark glyph="q" label="Qori" size={28} />
        </a>
        <div className="flex items-center gap-4 text-sm text-muted-foreground sm:gap-5">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`py-2 transition-colors hover:text-foreground ${link.wide ? "hidden sm:inline" : ""}`}
            >
              {link.label}
            </a>
          ))}
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden size-10 items-center justify-center rounded-full transition-colors hover:text-foreground sm:inline-flex"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden size-10 items-center justify-center rounded-full transition-colors hover:text-foreground sm:inline-flex"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
        </div>
      </nav>
    </header>
  );
}

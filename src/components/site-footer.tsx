import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const externalLinks = [
  { href: "https://github.com/kaustuvc", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/kaustuvchatterjee",
    label: "LinkedIn",
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 Kaustuv Chatterjee</p>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} (opens in a new tab)`}
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
          >
            Contact
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </footer>
  );
}

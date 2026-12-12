import Link from "next/link";
import { NavDrawer } from "@/components/nav-drawer";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="rounded-sm text-sm font-semibold tracking-tight transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Kaustuv Chatterjee
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle className="hidden sm:inline-flex" />
          <NavDrawer />
        </div>
      </div>
    </header>
  );
}

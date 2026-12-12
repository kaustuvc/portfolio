"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function NavDrawer() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="size-11" aria-label="Open navigation">
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85vw] max-w-sm p-6">
        <SheetHeader className="p-0">
          <SheetTitle className="text-left">Kaustuv Chatterjee</SheetTitle>
          <SheetDescription className="text-left">
            Sections with more detail.
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Sections" className="mt-2">
          <ul className="flex flex-col">
            {navItems.map((item) => {
              const active = pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <SheetClose asChild>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="flex min-h-12 items-center rounded-lg px-2 text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                </li>
              );
            })}
          </ul>
        </nav>

        <SheetFooter className="mt-auto gap-4 p-0">
          <Separator />
          <SheetClose asChild>
            <Button asChild className="min-h-11 w-full">
              <Link href="/contact?intent=resume">Request résumé</Link>
            </Button>
          </SheetClose>
          <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>Theme</span>
            <ThemeToggle />
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

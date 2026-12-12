import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-start px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        The link may be outdated or mistyped.
      </p>
      <Button asChild className="mt-8 min-h-11 px-4">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  );
}

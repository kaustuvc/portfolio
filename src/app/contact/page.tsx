import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPageContent } from "@/components/contact-page-content";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Contact — Kaustuv Chatterjee",
  description:
    "Send a message about a role, a project, or a résumé request.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 sm:py-20">
      <PageHeader
        title="Contact"
        description="Send a message about a role, a project, or a résumé request. Name and email are required; the message box unlocks once your email is valid."
      />

      <div className="mt-10">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-96 rounded-xl border border-dashed"
            />
          }
        >
          <ContactPageContent />
        </Suspense>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
        Nothing is stored on this site. Messages are delivered through Web3Forms,
        which keeps submissions for up to 7 days — see their{" "}
        <a
          href="https://web3forms.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Web3Forms privacy policy (opens in a new tab)"
          className="underline underline-offset-2 hover:text-foreground"
        >
          privacy policy
        </a>
        .
      </p>
    </div>
  );
}

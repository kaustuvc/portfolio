"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/contact-form";

export function ContactPageContent() {
  const searchParams = useSearchParams();
  const intent =
    searchParams.get("intent") === "resume" ? "resume" : "general";

  return (
    <ContactForm
      intent={intent}
      accessKey={process.env.NEXT_PUBLIC_WEB3FORMS_KEY}
    />
  );
}

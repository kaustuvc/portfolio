"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/profile";
import {
  MESSAGE_WORD_LIMIT,
  buildPayload,
  countWords,
  isValidEmail,
  validateContact,
  type ContactIntent,
  type ContactValues,
} from "@/lib/validation";

const RESUME_MESSAGE =
  "Hi Kaustuv, could you share your résumé? I'd like to learn more about your background.";

type Status = "idle" | "success" | "error";

type ContactFormProps = {
  intent?: ContactIntent;
  accessKey?: string;
};

export function ContactForm({ intent = "general", accessKey }: ContactFormProps) {
  if (!accessKey) {
    return <ConfigurationNotice />;
  }

  return <ContactFormFields intent={intent} accessKey={accessKey} />;
}

function ConfigurationNotice() {
  return (
    <div role="status" className="rounded-xl border border-dashed p-6">
      <p className="text-sm font-medium">The contact form is not configured yet.</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Set{" "}
        <code className="font-mono text-xs">NEXT_PUBLIC_WEB3FORMS_KEY</code> in
        the environment, or reach out on{" "}
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          className="font-medium text-foreground underline underline-offset-4"
        >
          LinkedIn
        </a>
        .
      </p>
    </div>
  );
}

function ContactFormFields({
  intent,
  accessKey,
}: {
  intent: ContactIntent;
  accessKey: string;
}) {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const counterId = useId();
  const hintId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const messageErrorId = useId();
  const honeypotId = useId();

  const [values, setValues] = useState<ContactValues>(() => ({
    name: "",
    email: "",
    message: intent === "resume" ? RESUME_MESSAGE : "",
  }));
  const [touched, setTouched] = useState<
    Partial<Record<keyof ContactValues, boolean>>
  >({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [sending, setSending] = useState(false);

  const emailValid = isValidEmail(values.email.trim());
  const wordCount = countWords(values.message);
  const errors = validateContact(values);
  const nameError = touched.name ? errors.name : undefined;
  const emailError = touched.email ? errors.email : undefined;
  const messageError =
    touched.message || wordCount > MESSAGE_WORD_LIMIT
      ? errors.message
      : undefined;
  const overWordLimit = wordCount > MESSAGE_WORD_LIMIT;
  const formValid = Object.keys(errors).length === 0;

  const update =
    (field: keyof ContactValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((previous) => ({ ...previous, [field]: event.target.value }));
    };

  const markTouched = (field: keyof ContactValues) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true, message: true });

    if (honeypot !== "") {
      return;
    }

    if (Object.keys(validateContact(values)).length > 0) {
      return;
    }

    setSending(true);
    setStatus("idle");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(buildPayload(values, accessKey, intent)),
        signal: controller.signal,
      });
      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (!response.ok || result?.success !== true) {
        throw new Error("Submission rejected");
      }

      setValues({ name: "", email: "", message: "" });
      setTouched({});
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor={nameId}>Name</Label>
        <Input
          id={nameId}
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          onBlur={markTouched("name")}
          disabled={sending}
          aria-invalid={nameError ? true : undefined}
          aria-describedby={nameError ? nameErrorId : undefined}
        />
        {nameError ? (
          <p id={nameErrorId} className="text-sm text-destructive">
            {nameError}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor={emailId}>Email</Label>
        <Input
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          onBlur={markTouched("email")}
          disabled={sending}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? emailErrorId : undefined}
        />
        {emailError ? (
          <p id={emailErrorId} className="text-sm text-destructive">
            {emailError}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor={messageId}>Message</Label>
        <Textarea
          id={messageId}
          name="message"
          rows={6}
          value={values.message}
          onChange={update("message")}
          onBlur={markTouched("message")}
          readOnly={!emailValid}
          disabled={sending}
          aria-invalid={messageError ? true : undefined}
          aria-describedby={[
            !emailValid ? hintId : null,
            counterId,
            messageError ? messageErrorId : null,
          ]
            .filter(Boolean)
            .join(" ")}
        />
        {!emailValid ? (
          <p id={hintId} className="text-sm text-muted-foreground">
            Enter a valid email above to unlock this field.
          </p>
        ) : null}
        <p
          id={counterId}
          aria-live="polite"
          className={
            overWordLimit
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {wordCount} / {MESSAGE_WORD_LIMIT} words
        </p>
        {messageError ? (
          <p id={messageErrorId} className="text-sm text-destructive">
            {messageError}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={honeypotId}>Website</label>
        <input
          id={honeypotId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <Button
        type="submit"
        className="min-h-11 w-full px-5 sm:w-auto"
        disabled={sending || !formValid}
      >
        {sending ? "Sending…" : "Send message"}
      </Button>

      {status === "success" ? (
        <p role="status" className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
          Thanks — your message was sent. I&apos;ll reply by email.
        </p>
      ) : null}

      {status === "error" ? (
        <div role="alert" className="text-sm text-destructive">
          Something went wrong. Please try again, or reach me on{" "}
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="font-medium underline underline-offset-4"
          >
            LinkedIn
          </a>
          .
        </div>
      ) : null}
    </form>
  );
}

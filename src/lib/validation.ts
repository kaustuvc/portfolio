export const NAME_MAX = 80;
export const EMAIL_MAX = 254;
export const MESSAGE_WORD_LIMIT = 150;
export const MESSAGE_CHAR_LIMIT = 1200;

export type ContactIntent = "general" | "resume";

export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return value.length > 0 && value.length <= EMAIL_MAX && EMAIL_PATTERN.test(value);
}

export function countWords(value: string): number {
  const trimmed = value.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name === "") {
    errors.name = "Enter your name.";
  } else if (name.length > NAME_MAX) {
    errors.name = `Keep your name to ${NAME_MAX} characters or fewer.`;
  }

  if (email === "") {
    errors.email = "Enter your email.";
  } else if (!isValidEmail(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (message === "") {
    errors.message = "Write a message.";
  } else if (countWords(message) > MESSAGE_WORD_LIMIT) {
    errors.message = `Keep the message to ${MESSAGE_WORD_LIMIT} words or fewer.`;
  } else if (message.length > MESSAGE_CHAR_LIMIT) {
    errors.message = `Keep the message to ${MESSAGE_CHAR_LIMIT} characters or fewer.`;
  }

  return errors;
}

export function buildPayload(
  values: ContactValues,
  accessKey: string,
  intent: ContactIntent,
) {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const subjectName = name.replace(/\s+/g, " ");
  const subject =
    intent === "resume"
      ? `Résumé request — ${subjectName}`
      : `Portfolio — message from ${subjectName}`;

  return {
    access_key: accessKey,
    subject,
    from_name: name,
    name,
    email,
    message,
  };
}

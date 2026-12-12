import { describe, expect, it } from "vitest";
import {
  EMAIL_MAX,
  MESSAGE_CHAR_LIMIT,
  MESSAGE_WORD_LIMIT,
  NAME_MAX,
  buildPayload,
  countWords,
  isValidEmail,
  validateContact,
  type ContactValues,
} from "./validation";

const validValues: ContactValues = {
  name: "Kaustuv Chatterjee",
  email: "kaustuv@example.com",
  message: "Hello, I would like to request your résumé.",
};

describe("isValidEmail", () => {
  it.each([
    "person@example.com",
    "person+tag@example.com",
    "person@mail.example.co.uk",
    "Person@Example.COM",
  ])("accepts %s", (email) => {
    expect(isValidEmail(email)).toBe(true);
  });

  it.each([
    "",
    "plainaddress",
    "person@",
    "person@example",
    "person @example.com",
    " person@example.com",
    "person@@example.com",
    "@example.com",
    "person@.com",
  ])("rejects %j", (email) => {
    expect(isValidEmail(email)).toBe(false);
  });

  it("rejects an address longer than the limit", () => {
    const local = "a".repeat(EMAIL_MAX - "@example.com".length + 1);
    const tooLong = `${local}@example.com`;

    expect(tooLong.length).toBe(EMAIL_MAX + 1);
    expect(isValidEmail(tooLong)).toBe(false);
  });
});

describe("countWords", () => {
  it("returns zero for empty or whitespace input", () => {
    expect(countWords("")).toBe(0);
    expect(countWords("   \n\t  ")).toBe(0);
  });

  it("counts whitespace-separated words across lines", () => {
    expect(countWords("one two three")).toBe(3);
    expect(countWords("one\n\ntwo\t three")).toBe(3);
    expect(countWords("  one  ")).toBe(1);
  });

  it("counts the limit boundaries", () => {
    const words = (count: number) => Array.from({ length: count }, (_, i) => `w${i}`).join(" ");

    expect(countWords(words(MESSAGE_WORD_LIMIT))).toBe(MESSAGE_WORD_LIMIT);
    expect(countWords(words(MESSAGE_WORD_LIMIT + 1))).toBe(MESSAGE_WORD_LIMIT + 1);
  });
});

describe("validateContact", () => {
  it("accepts valid values", () => {
    expect(validateContact(validValues)).toEqual({});
  });

  it("requires a name within the limit", () => {
    expect(validateContact({ ...validValues, name: "" })).toHaveProperty("name");
    expect(validateContact({ ...validValues, name: "   " })).toHaveProperty("name");
    expect(
      validateContact({ ...validValues, name: "a".repeat(NAME_MAX + 1) }),
    ).toHaveProperty("name");
  });

  it("requires a valid email", () => {
    expect(validateContact({ ...validValues, email: "" })).toHaveProperty("email");
    expect(validateContact({ ...validValues, email: "not-an-email" })).toHaveProperty("email");
  });

  it("requires a message within the word and character limits", () => {
    expect(validateContact({ ...validValues, message: "" })).toHaveProperty("message");
    expect(
      validateContact({
        ...validValues,
        message: Array.from({ length: MESSAGE_WORD_LIMIT + 1 }, (_, i) => `w${i}`).join(" "),
      }),
    ).toHaveProperty("message");
    expect(
      validateContact({ ...validValues, message: "a".repeat(MESSAGE_CHAR_LIMIT + 1) }),
    ).toHaveProperty("message");
  });
});

describe("buildPayload", () => {
  it("trims values and builds a general subject", () => {
    const payload = buildPayload(
      {
        name: "  Kaustuv Chatterjee  ",
        email: "  kaustuv@example.com  ",
        message: "  Hello there.  ",
      },
      "access-key",
      "general",
    );

    expect(payload).toEqual({
      access_key: "access-key",
      subject: "Portfolio — message from Kaustuv Chatterjee",
      from_name: "Kaustuv Chatterjee",
      name: "Kaustuv Chatterjee",
      email: "kaustuv@example.com",
      message: "Hello there.",
    });
  });

  it("builds a résumé subject and strips line breaks from the name", () => {
    const payload = buildPayload(
      { ...validValues, name: "Kaustuv\r\nChatterjee" },
      "access-key",
      "resume",
    );

    expect(payload.subject).toBe("Résumé request — Kaustuv Chatterjee");
    expect(payload.name).toBe("Kaustuv\r\nChatterjee");
    expect(payload.from_name).toBe("Kaustuv\r\nChatterjee");
  });
});

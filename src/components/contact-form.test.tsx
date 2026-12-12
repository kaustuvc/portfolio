import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MESSAGE_WORD_LIMIT } from "@/lib/validation";
import { ContactForm } from "./contact-form";

const words = (count: number) =>
  Array.from({ length: count }, (_, index) => `word${index}`).join(" ");

function fillField(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function fillValidForm() {
  fillField("Name", "Kaustuv Chatterjee");
  fillField("Email", "kaustuv@example.com");
  fillField("Message", "Hello there.");
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("renders the form when an access key is present", () => {
    render(<ContactForm accessKey="test-key" />);

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send message" })).toBeDisabled();
  });

  it("locks the message until the email is valid, preserving typed text", () => {
    render(<ContactForm accessKey="test-key" />);
    const message = screen.getByLabelText("Message");

    expect(message).toHaveAttribute("readonly");

    fillField("Email", "not-an-email");
    expect(message).toHaveAttribute("readonly");

    fillField("Email", "kaustuv@example.com");
    expect(message).not.toHaveAttribute("readonly");

    fillField("Message", "Hello there.");
    expect(message).toHaveValue("Hello there.");

    fillField("Email", "");
    expect(message).toHaveAttribute("readonly");
    expect(message).toHaveValue("Hello there.");
  });

  it("counts words and blocks messages over the limit without truncating", () => {
    render(<ContactForm accessKey="test-key" />);
    fillField("Name", "Kaustuv Chatterjee");
    fillField("Email", "kaustuv@example.com");

    fillField("Message", words(MESSAGE_WORD_LIMIT + 1));
    expect(screen.getByText(`${MESSAGE_WORD_LIMIT + 1} / ${MESSAGE_WORD_LIMIT} words`)).toBeInTheDocument();
    expect(screen.getByText(/150 words or fewer/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send message" })).toBeDisabled();
    expect(screen.getByLabelText("Message")).toHaveValue(words(MESSAGE_WORD_LIMIT + 1));

    fillField("Message", words(MESSAGE_WORD_LIMIT));
    expect(screen.queryByText(/150 words or fewer/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send message" })).toBeEnabled();
  });

  it("posts the exact payload, confirms success, and resets", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<ContactForm accessKey="test-key" />);
    fillValidForm();
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText(/message was sent/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({
      access_key: "test-key",
      subject: "Portfolio — message from Kaustuv Chatterjee",
      from_name: "Kaustuv Chatterjee",
      name: "Kaustuv Chatterjee",
      email: "kaustuv@example.com",
      message: "Hello there.",
    });

    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("shows a retry message and preserves values when the request fails", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    render(<ContactForm accessKey="test-key" />);
    fillValidForm();
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/something went wrong/i);
    expect(screen.getByLabelText("Name")).toHaveValue("Kaustuv Chatterjee");
    expect(screen.getByLabelText("Message")).toHaveValue("Hello there.");
  });

  it("silently drops submissions when the honeypot is filled", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const { container } = render(<ContactForm accessKey="test-key" />);
    fillValidForm();

    const honeypot = container.querySelector('input[name="website"]');
    expect(honeypot).not.toBeNull();
    fireEvent.change(honeypot as HTMLInputElement, {
      target: { value: "https://spam.example" },
    });

    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("shows a configuration notice when the access key is missing", () => {
    render(<ContactForm />);

    expect(screen.getByText(/not configured yet/i)).toBeInTheDocument();
    expect(screen.queryByLabelText("Message")).not.toBeInTheDocument();
  });

  it("prefills a résumé request and uses the résumé subject", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<ContactForm accessKey="test-key" intent="resume" />);
    const message = screen.getByLabelText("Message");
    expect((message as HTMLTextAreaElement).value).toMatch(/résumé/i);

    fillField("Name", "Kaustuv Chatterjee");
    fillField("Email", "kaustuv@example.com");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.subject).toBe("Résumé request — Kaustuv Chatterjee");
  });
});

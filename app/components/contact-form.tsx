"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  contact: string;
  occupation: string;
  email: string;
};

const initialState: FormState = {
  name: "",
  contact: "",
  occupation: "",
  email: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });

  function updateField(key: keyof FormState, value: string) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    const message = encodeURIComponent(
      [
        "New Free Call Request",
        "",
        `Name: ${form.name}`,
        `Contact No.: ${form.contact}`,
        `Occupation: ${form.occupation}`,
        `Email: ${form.email}`,
      ].join("\n"),
    );

    // Open a placeholder tab synchronously so the browser won't block WhatsApp later.
    const whatsappWindow = window.open("", "_blank", "noopener,noreferrer");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong while sending your request.");
      }

      if (whatsappWindow) {
        whatsappWindow.location.href = `https://wa.me/9779855072537?text=${message}`;
      } else {
        window.location.href = `https://wa.me/9779855072537?text=${message}`;
      }

      setStatus({
        type: "success",
        message: "Your request was sent successfully. WhatsApp is opening as well.",
      });
      setForm(initialState);
    } catch (error) {
      if (whatsappWindow) {
        whatsappWindow.location.href = `https://wa.me/9779855072537?text=${message}`;
      } else {
        window.location.href = `https://wa.me/9779855072537?text=${message}`;
      }
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? `${error.message} WhatsApp is opening so you can still send the lead manually.`
            : "Unable to send your request right now. WhatsApp is opening so you can still send the lead manually.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="mt-7 grid gap-4" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your name"
        value={form.name}
        onChange={(event) => updateField("name", event.target.value)}
        required
        className="rounded-2xl border border-[rgba(20,32,19,0.10)] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[rgba(31,106,66,0.10)]"
      />
      <input
        type="tel"
        name="contact"
        placeholder="Contact number"
        value={form.contact}
        onChange={(event) => updateField("contact", event.target.value)}
        required
        className="rounded-2xl border border-[rgba(20,32,19,0.10)] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[rgba(31,106,66,0.10)]"
      />
      <input
        type="text"
        name="occupation"
        placeholder="Occupation"
        value={form.occupation}
        onChange={(event) => updateField("occupation", event.target.value)}
        required
        className="rounded-2xl border border-[rgba(20,32,19,0.10)] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[rgba(31,106,66,0.10)]"
      />
      <input
        type="email"
        name="email"
        placeholder="Email address"
        value={form.email}
        onChange={(event) => updateField("email", event.target.value)}
        required
        className="rounded-2xl border border-[rgba(20,32,19,0.10)] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[rgba(31,106,66,0.10)]"
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(17,34,19,0.12)] transition hover:-translate-y-0.5 hover:bg-[var(--primary-strong)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Sending..." : "Book A Free Call"}
      </button>
      {status.type !== "idle" ? (
        <p
          className={`text-sm leading-6 ${
            status.type === "success" ? "text-[var(--primary)]" : "text-[#b42318]"
          }`}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

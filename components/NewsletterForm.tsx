"use client";

import { FormEvent, useId, useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [message, setMessage] = useState("");
  const newsletterUrl = process.env.NEXT_PUBLIC_NEWSLETTER_URL;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const email = new FormData(form).get("email")?.toString().trim() ?? "";

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      event.preventDefault();
      setMessage("Enter a valid email address.");
      return;
    }

    if (!newsletterUrl) {
      event.preventDefault();
      setMessage("Newsletter signup is not connected yet. Please check back soon.");
      return;
    }

    setMessage("Opening the secure subscription form…");
  }

  return (
    <form
      className={`newsletter-form${compact ? " newsletter-form-compact" : ""}`}
      action={newsletterUrl || undefined}
      method="post"
      target={newsletterUrl ? "_blank" : undefined}
      onSubmit={handleSubmit}
      noValidate
    >
      <label className="sr-only" htmlFor={id}>Email address</label>
      <div className="newsletter-controls">
        <input id={id} name="email" type="email" inputMode="email" autoComplete="email" placeholder="Email address" required />
        <button className="button" type="submit">Subscribe</button>
      </div>
      <p className="form-note" aria-live="polite">{message}</p>
    </form>
  );
}

"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "invalid" | "success" | "error";

export default function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("invalid");
      return;
    }
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className={`waitlist success${compact ? " compact" : ""}`} role="status">
        <p className="waitlist-title">You’re on the list.</p>
        <p>We’ll email you once, when Motivv for Windows is ready.</p>
      </div>
    );
  }

  return (
    <form className={`waitlist${compact ? " compact" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="waitlist-row">
        <label className="sr-only" htmlFor={compact ? "waitlist-email-hero" : "waitlist-email"}>
          Email
        </label>
        <input
          id={compact ? "waitlist-email-hero" : "waitlist-email"}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-invalid={status === "invalid"}
        />
        <button type="submit">Join the waitlist</button>
      </div>
      {status === "invalid" && (
        <p className="waitlist-error">Enter an email address like name@example.com.</p>
      )}
      {status === "error" && (
        <p className="waitlist-error">We couldn’t add you just now. Check your connection and try again.</p>
      )}
      <p className="waitlist-note">One email when it’s ready. No newsletter.</p>
      <p className="waitlist-fine">
        We’ll only use your email to tell you when Motivv for Windows is ready.{" "}
        <a href="/privacy">Privacy</a>
      </p>
    </form>
  );
}

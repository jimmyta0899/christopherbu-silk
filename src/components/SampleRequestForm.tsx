"use client";

import { useState, type FormEvent } from "react";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

const FORM_ENDPOINT = "https://forms.sinosourcinghub.com/submit/silk";

type SubmitState = "idle" | "sending" | "sent" | "error";

export default function SampleRequestForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [errorDetail, setErrorDetail] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload: Record<string, string | string[]> = {};
    data.forEach((value, key) => {
      const text = String(value);
      if (key === "fabrics") {
        const existing = payload.fabrics;
        payload.fabrics = Array.isArray(existing)
          ? [...existing, text]
          : [text];
      } else {
        payload[key] = text;
      }
    });
    payload._subject = `Free silk sample request - ${payload.name || "website"}`;
    payload._replyto = String(payload.email || "");

    setState("sending");
    setErrorDetail("");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      await response.json();
      setState("sent");
      form.reset();
    } catch (err) {
      setErrorDetail(err instanceof Error ? err.message : "unknown error");
      setState("error");
    }
  }

  return (
    <>
      <form
        action={FORM_ENDPOINT}
        method="post"
        data-lead="sample_request"
        onSubmit={handleSubmit}
        className="mt-6 space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" required placeholder="Your full name" />
          <Field label="Brand / Company" required placeholder="Brand or company name" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Country" required placeholder="Country" />
          <Field label="Email" type="email" required placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="intended_use" className="text-sm font-medium text-ink-soft">
            Intended use
          </label>
          <input
            id="intended_use"
            name="intended_use"
            className="mt-1.5 w-full rounded-none border border-line bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-jade"
            placeholder="e.g. evening gowns, custom dyeing, weaving"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink-soft">
            Select fabrics
          </label>
          <div className="mt-2 flex flex-wrap gap-3">
            {products.map((p) => (
              <label
                key={p.slug}
                htmlFor={`fabric-${p.slug}`}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft"
              >
                <input id={`fabric-${p.slug}`} type="checkbox" name="fabrics" value={p.slug} aria-label={p.name} className="accent-jade" />
                {p.name}
              </label>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Est. quantity" placeholder="e.g. 100 kg / 300 m" />
          <Field label="Target market" placeholder="e.g. EU, USA, Middle East" />
        </div>
        <div>
          <label htmlFor="how_did_you_hear" className="text-sm font-medium text-ink-soft">
            How did you hear about us?
          </label>
          <select
            id="how_did_you_hear"
            name="how_did_you_hear"
            defaultValue=""
            className="mt-1.5 w-full rounded-none border border-line bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-jade"
          >
            <option value="">Select one (optional)</option>
            <option value="Google search">Google search</option>
            <option value="AI assistant (ChatGPT, Gemini, etc.)">AI assistant (ChatGPT, Gemini, etc.)</option>
            <option value="Referral / word of mouth">Referral / word of mouth</option>
            <option value="Trade show or fair">Trade show or fair</option>
            <option value="Social media">Social media</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-full bg-jade px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-jade-deep disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state === "sending" ? "Sending…" : "Request Free Samples"}
        </button>
      </form>

      {state === "sent" && (
        <p
          role="status"
          className="mt-5 border border-jade/40 bg-ivory-deep p-4 text-sm text-jade-deep"
        >
          Thank you. Your sample request has been sent. We will confirm
          availability and reply by email.
        </p>
      )}
      {state === "error" && (
        <p
          role="alert"
          className="mt-5 border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          The request could not be sent ({errorDetail}). Please email us
          directly at{" "}
          <a className="underline" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          .
        </p>
      )}
    </>
  );
}

function Field({
  label,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const name = label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink-soft">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-none border border-line bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-jade"
      />
    </div>
  );
}

"use client";

import { useState } from "react";
import { Copy } from "@/components/icons";
import { Kinetic } from "@/components/ui/Kinetic";
import { Magnetic } from "@/components/ui/Magnetic";
import { Shore } from "@/components/ui/Shore";
import { contact, profile } from "@/content/profile";
import { copyText } from "@/lib/toast";

const INTENTS = ["A full-time role", "A project", "Just saying hello"] as const;

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; email: string }
  | { kind: "mailto" }
  | { kind: "error"; detail: string };

export function Contact() {
  const [intent, setIntent] = useState<(typeof INTENTS)[number]>(INTENTS[0]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status.kind === "sending") return;
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      const subject = `${intent}: a note from ${name}`;
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "mailto" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          to_name: profile.name,
          to_email: contact.email,
          name,
          email,
          intent,
          title: `${intent}: portfolio message from ${name}`,
          message: `[${intent}]\n\n${message}`,
        },
        { publicKey },
      );
      setStatus({ kind: "sent", email });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      const detail =
        (error as { text?: string; message?: string })?.text ||
        (error as Error)?.message ||
        "The email service didn’t respond.";
      setStatus({ kind: "error", detail });
    }
  };

  const field =
    "w-full border-0 border-b border-cream/45 bg-transparent px-0 pb-3 pt-2 text-[1.125rem] text-cream outline-none transition-colors placeholder:text-on-laterite-soft/70 focus:border-cream";
  const label = "text-[0.9375rem] text-on-laterite-soft";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative mt-24 bg-laterite text-cream md:mt-36">
      <Shore />
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 pb-24 pt-20 sm:px-8 md:pb-32 md:pt-28 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-6">
          <Kinetic
            id="contact-title"
            className="font-display text-[clamp(3.5rem,8.5vw,9rem)] leading-[0.9] tracking-[-0.035em]"
          >
            Have a role in mind?
          </Kinetic>
          <p className="mt-8 max-w-[40ch] text-[1.1875rem] leading-[1.6] text-on-laterite-soft">
            I’m looking for a full-time role as a full-stack developer. Write about a job, a project, or something I built. I read every message.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.18}>
              <a
                href={`mailto:${contact.email}`}
                className="link-draw font-display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-tight"
              >
                {contact.email}
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => copyText(contact.email, "Email address copied")}
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/45 transition-colors hover:border-cream hover:bg-cream hover:text-laterite"
              aria-label="Copy email address"
              data-cursor="Copy"
            >
              <Copy size={16} />
            </button>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[1.0625rem]">
            <li>
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="link-draw">
                GitHub
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link-draw">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contact.resume} download="Anvitha_IK_Resume.pdf" className="link-draw">
                Résumé (PDF)
              </a>
            </li>
            <li className="text-on-laterite-soft">{profile.location}</li>
          </ul>
        </div>

        <form onSubmit={submit} className="lg:col-span-5 lg:col-start-8 lg:pt-4">
          <fieldset>
            <legend className={label}>I’m writing about</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {INTENTS.map((i) => (
                <label
                  key={i}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[0.9375rem] transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cream ${
                    intent === i ? "border-cream bg-cream text-laterite" : "border-cream/45 hover:border-cream"
                  }`}
                >
                  <input
                    type="radio"
                    name="intent"
                    value={i}
                    checked={intent === i}
                    onChange={() => setIntent(i)}
                    className="sr-only"
                  />
                  {i}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-10 space-y-9">
            <div>
              <label htmlFor="c-name" className={label}>
                Your name
              </label>
              <input
                id="c-name"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="c-email" className={label}>
                Your email
              </label>
              <input
                id="c-email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="c-msg" className={label}>
                Message
              </label>
              <textarea
                id="c-msg"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Magnetic strength={0.25}>
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-cream px-7 text-[1rem] text-laterite transition-colors duration-300 hover:bg-forest hover:text-cream disabled:opacity-60"
              >
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
            </Magnetic>
            <p aria-live="polite" className="max-w-[34ch] text-[0.9375rem] leading-snug text-on-laterite-soft">
              {status.kind === "sent" && `Message sent. I’ll reply to ${status.email}.`}
              {status.kind === "mailto" && "Your email app opened with the message filled in. Send it from there."}
              {status.kind === "error" && (
                <>
                  Couldn’t send: {status.detail} Write to{" "}
                  <a className="underline" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>{" "}
                  instead.
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

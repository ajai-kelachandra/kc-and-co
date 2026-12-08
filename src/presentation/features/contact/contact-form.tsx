"use client";

import { site } from "@/shared/config/site";

const field =
  "w-full border-b border-black/30 bg-transparent py-3 text-[13px] outline-none transition-colors placeholder:text-black/40 focus:border-black";
const compactField =
  "w-full border-b border-black/30 bg-transparent py-1.5 text-[13px] outline-none transition-colors placeholder:text-black/40 focus:border-black";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Enquiry from ${d.get("name")}`;
    const phone = d.get("phone");
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}${phone ? `\nPhone: ${phone}` : ""}\n\n${d.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className={`grid ${compact ? "gap-4" : "gap-8"}`}>
      <label className="grid gap-1 text-xs font-medium">
        Name
        <input name="name" required autoComplete="name" className={compact ? compactField : field} />
      </label>
      <label className="grid gap-1 text-xs font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className={compact ? compactField : field} />
      </label>
      <label className="grid gap-1 text-xs font-medium">
        Phone number <span className="font-normal text-black/50">(optional)</span>
        <input name="phone" type="tel" autoComplete="tel" className={compact ? compactField : field} />
      </label>
      <label className="grid gap-1 text-xs font-medium">
        Message
        <textarea name="message" rows={compact ? 3 : 4} required className={field} />
      </label>
      <div>
        <button
          type="submit"
          className="inline-flex h-10 items-center rounded-full bg-black px-5 text-xs font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Send an enquiry
        </button>
      </div>
    </form>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FloatingCard } from "./floating-card";
import { site } from "@/shared/config/site";
import { ContactForm } from "@/presentation/features/contact/contact-form";

function Star({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0c.6 6.6 4.8 11.4 12 12-7.2.6-11.4 5.4-12 12-.6-6.6-4.8-11.4-12-12C7.2 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [contactOpen, setContactOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (contactOpen && !dialog.open) dialog.showModal();
    if (!contactOpen && dialog.open) dialog.close();
  }, [contactOpen]);

  return (
    <section className="relative flex min-h-0 flex-col items-center overflow-hidden px-6 pt-5 pb-0 md:min-h-[calc(100svh-5rem)]">
      <h1 aria-label="We build what moves you forward." className="relative z-[60] text-center text-[clamp(1.75rem,4.2vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
        <motion.span
          aria-hidden="true"
          className="block"
          initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1.8, ease: "easeInOut" }}
        >
          We build what
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="block text-black"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1.3, delay: 1.8, ease: "easeOut" }}
        >
          <span className="text-black/55">moves</span> you forward.
        </motion.span>
      </h1>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => setContactOpen(true)}
          className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#1a1a1a] px-6 text-[13px] font-medium text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Start a conversation
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M2 8h12M9 3l5 5-5 5" />
          </svg>
        </button>
      </div>

      <FloatingCard
        title="Software built with purpose."
        text="Thoughtful digital experiences and intelligent technology."
        className="left-[7%] top-[14%]"
        rotate={-8}
      />
      <FloatingCard
        title="Start a conversation."
        text="Every meaningful project begins with one."
        className="right-[7%] top-[40%]"
        rotate={7}
        delay={1.5}
        onClick={() => setContactOpen(true)}
      />

      <div className="mt-5 -mx-6 w-[calc(100%+3rem)] max-w-none md:mx-0 md:mt-10 md:w-full md:max-w-[44rem]">
        <Image
          src="/hero-center.webp"
          alt=""
          width={1080}
          height={720}
          priority
          className="h-auto w-full animate-hero-image"
        />
      </div>

      <p className="absolute bottom-6 left-6 hidden text-xs leading-relaxed text-black/55 md:left-[6.5%] md:block">
        <span className="mb-3 block h-px w-10 bg-black/25" />
        {site.tagline}
        <br />
        An independent studio.
      </p>
      <p className="absolute bottom-6 right-6 hidden items-center gap-3 text-xs leading-relaxed text-black/55 md:flex md:right-[6.5%]">
        <Star className="size-4 text-black animate-star" />
        <span>
          Less complexity.
          <br />
          More possibility.
        </span>
      </p>

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-dialog-title"
        onClose={() => setContactOpen(false)}
        className="animate-modal-zoom fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(92vw,36rem)] overflow-hidden rounded-3xl bg-white p-0 text-black shadow-2xl backdrop:bg-black/45"
      >
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-6">
            <div>
              <h2 id="contact-dialog-title" className="text-2xl font-semibold tracking-tight">Contact us</h2>
              <p className="mt-2 text-sm text-black/60">Tell us a little about what you have in mind.</p>
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact form"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-xl text-black/60 transition-colors hover:bg-black/5 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              ×
            </button>
          </div>
          <ContactForm compact />
        </div>
      </dialog>


    </section>
  );
}

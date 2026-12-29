import Image from "next/image";
import Link from "next/link";
import { site } from "@/shared/config/site";
import { Container } from "@/presentation/components/ui/section";

export function Footer() {
  return (
    <footer className="bg-background py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <Image src="/logo.png" alt={site.name} width={1918} height={491} className="h-8 w-auto" />
              <p className="mt-2 text-xs font-medium">{site.tagline}</p>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-black/70">{site.description}</p>
            </div>
            <ul className="flex items-center gap-3" aria-label="Social media">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-black/10 text-black/70 transition-colors hover:border-black/30 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  >
                    {s.label === "Instagram" ? (
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                        <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.5h3.8v11H3.3v-11Zm6.2 0h3.6V11h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.7v5.7h-3.8v-5.1c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v5.2H9.5v-11Z" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-5 border-t border-black/10 pt-5 sm:flex-row sm:items-center">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:justify-start">
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/services" className="hover:underline">Services</Link></li>
              <li><Link href="/work" className="hover:underline">Work</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
            </ul>
            <p className="text-center text-xs text-black/60 sm:text-left">© 2026 {site.name} All rights reserved.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

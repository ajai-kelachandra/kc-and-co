import Image from "next/image";
import Link from "next/link";
import { site } from "@/shared/config/site";
import { Container } from "@/presentation/components/ui/section";

export function Footer() {
  return (
    <footer className="mt-auto bg-white py-16">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Image src="/logo.png" alt={site.name} width={1918} height={491} className="h-8 w-auto" />
            <p className="mt-2 text-xs">{site.tagline}</p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-black/70">{site.description}</p>
          </div>
          <ul className="grid content-start gap-3 text-xs">
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/services" className="hover:underline">Services</Link></li>
            <li><Link href="/work" className="hover:underline">Work</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
          <ul className="grid content-start gap-3 text-xs">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a>
              </li>
            ))}
            <li><Link href="/contact" className="hover:underline">Get in touch ↗</Link></li>
          </ul>
        </div>
        <p className="mt-16 text-xs text-black/60">© 2026 {site.name} All rights reserved.</p>
      </Container>
    </footer>
  );
}

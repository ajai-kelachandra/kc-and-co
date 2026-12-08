import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-6 md:px-10 ${className}`}>{children}</div>;
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`py-24 md:py-36 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="pb-8 pt-20 md:pb-12 md:pt-32">
      <Container>
        <h1 className="max-w-4xl text-[clamp(1.5rem,3vw,2.25rem)] font-normal leading-[1.02] tracking-[-0.02em]">
          {title}
        </h1>
        {children && <div className="mt-8 max-w-xl text-[13px] leading-relaxed text-black/70">{children}</div>}
      </Container>
    </header>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return <h2 className="text-[clamp(1.25rem,2vw,1.5rem)] font-normal leading-[1.08] tracking-[-0.015em]">{children}</h2>;
}

export function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`max-w-xl text-[13px] leading-relaxed text-black/70 ${className}`}>{children}</p>;
}

export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-10 items-center rounded-full bg-black px-5 text-xs font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-xs font-medium underline decoration-black/30 underline-offset-[6px] transition-colors hover:decoration-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      {children}
    </Link>
  );
}

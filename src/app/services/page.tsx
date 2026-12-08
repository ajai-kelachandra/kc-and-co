import type { Metadata } from "next";
import { services } from "@/shared/config/site";
import { Container, PageHeading } from "@/presentation/components/ui/section";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore KC AND CO.'s web and digital products, software engineering, product design, mobile apps, and AI automation services.",
};

export default function Services() {
  return (
    <main>
      <PageHeading title="Considered solutions. Carefully built.">
        We work across design, technology and engineering to create digital solutions that serve a purpose.
      </PageHeading>
      <Container className="mt-16 pb-24">
        <ol className="border-t border-black/15">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-4 border-b border-black/15 py-10 md:grid-cols-[8rem_1fr_1fr] md:gap-10">
              <span className="text-xs text-black/50">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="text-sm font-medium">{s.title}</h2>
              <p className="max-w-md text-[13px] leading-relaxed text-black/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </main>
  );
}

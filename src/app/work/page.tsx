import type { Metadata } from "next";
import { ButtonLink, Heading, PageHeading, Section } from "@/presentation/components/ui/section";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore KC AND CO.'s approach to digital projects, from understanding the challenge through design, engineering, and delivery.",
};

const parts = ["Project name", "Overview", "The challenge", "Our approach", "The outcome", "Technologies"];

export default function Work() {
  return (
    <main>
      <PageHeading title="Selected work.">
        A reflection of our thinking, craft and approach to solving problems.
      </PageHeading>
      <Section className="mt-16 border-t border-black/15">
        <ul className="grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {parts.map((p) => (
            <li key={p} className="border-b border-black/15 pb-4">{p}</li>
          ))}
        </ul>
      </Section>
      <Section className="border-t border-black/15">
        <Heading>Have a project in mind? Let&apos;s talk.</Heading>
        <div className="mt-10">
          <ButtonLink href="/contact">Start a conversation</ButtonLink>
        </div>
      </Section>
    </main>
  );
}

import type { Metadata } from "next";
import { Body, Heading, PageHeading, Section } from "@/presentation/components/ui/section";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about KC AND CO., an independent technology studio bringing thoughtful design and engineering together to create purposeful digital solutions.",
};

export default function About() {
  return (
    <main>
      <PageHeading title="A different way to think about technology.">
        <p>KC AND CO is an independent technology studio focused on creating meaningful digital solutions.</p>
        <p className="mt-4">
          We bring together creative thinking, thoughtful design and engineering to turn complex
          ideas into simple experiences.
        </p>
      </PageHeading>
      <Section className="mt-16 border-t border-black/15">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-xs font-medium">Our philosophy</h2>
            <Heading>Built with purpose.</Heading>
          </div>
          <Body>
            We value clarity over complexity, substance over noise and thoughtful execution over
            unnecessary complication.
          </Body>
        </div>
      </Section>
      <Section className="border-t border-black/15">
        <div className="grid gap-8 md:grid-cols-2">
          <h2 className="text-xs font-medium">Our vision</h2>
          <Heading>To create technology that makes a lasting difference.</Heading>
        </div>
      </Section>
    </main>
  );
}

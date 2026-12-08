import type { Metadata } from "next";
import { site } from "@/shared/config/site";
import { ContactForm } from "@/presentation/features/contact/contact-form";
import { PageHeading, Section } from "@/presentation/components/ui/section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with KC AND CO. about your digital product, software, design, or technology project.",
};

export default function Contact() {
  return (
    <main>
      <PageHeading title="Let's start with an idea.">
        <p>Every meaningful project begins with a conversation.</p>
        <p className="mt-4">Tell us what you&apos;re thinking. We&apos;ll take it from there.</p>
      </PageHeading>
      <Section className="mt-16 border-t border-black/15">
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <dl className="grid content-start gap-8 text-[13px]">
            <div>
              <dt className="text-xs font-medium">Email</dt>
              <dd className="mt-2 text-black/70">
                <a href={`mailto:${site.email}`} className="underline decoration-black/30 underline-offset-4 hover:decoration-black">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium">Location</dt>
              <dd className="mt-2 text-black/70">{site.location}</dd>
            </div>
          </dl>
        </div>
      </Section>
    </main>
  );
}

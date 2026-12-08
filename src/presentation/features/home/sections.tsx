import { homeServices } from "@/shared/config/site";
import { Body, ButtonLink, Heading, Section } from "@/presentation/components/ui/section";

export function Introduction() {
  return (
    <Section>
      <div className="grid gap-8 md:grid-cols-2">
        <Heading>Technology, with intention.</Heading>
        <Body>
          We bring ideas to life through design, engineering and technology. Creating digital
          products that are purposeful, refined and built to last.
        </Body>
      </div>
    </Section>
  );
}

export function WhatWeDo() {
  return (
    <Section className="border-t border-black/15">
      <Heading>What we do.</Heading>
      <dl className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {homeServices.map((s) => (
          <div key={s.title}>
            <dt className="text-sm font-medium">{s.title}</dt>
            <dd className="mt-3 text-xs leading-relaxed text-black/70">{s.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Philosophy() {
  return (
    <Section className="border-t border-black/15">
      <div className="grid gap-8 md:grid-cols-2">
        <Heading>Less complexity. More possibility.</Heading>
        <Body>
          We believe the best solutions aren&apos;t necessarily the biggest. They&apos;re the ones
          that solve the right problems, beautifully.
        </Body>
      </div>
    </Section>
  );
}

export function Closing() {
  return (
    <Section className="border-t border-black/15">
      <Heading>Have something in mind?</Heading>
      <p className="mt-3 text-[13px] text-black/70">Let&apos;s give it shape.</p>
      <div className="mt-10">
        <ButtonLink href="/contact">Start a project</ButtonLink>
      </div>
    </Section>
  );
}

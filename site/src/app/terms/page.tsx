import type { Metadata } from "next";
import { ArrowRight, ButtonLink, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Terms"
        title="Terms"
        as="h1"
        lead="This page is being written as part of the next build phase."
      />
      <ButtonLink href="/" variant="secondary" className="mt-8">
        Back to home
        <ArrowRight />
      </ButtonLink>
    </Section>
  );
}

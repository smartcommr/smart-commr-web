import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using the SMART CoMM-R website, software and mobile app.",
};

// TODO: have this reviewed before launch, and set the effective date.
const effective = "To be confirmed at launch";

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use." lede={`Effective: ${effective}`} />
      <section className="py-16 sm:py-20">
        <Container className="prose-site max-w-[760px]">
          <h2>The software</h2>
          <p>
            SMART CoMM-R is open-source software licensed under the{" "}
            <a href={`${site.repo}/blob/main/LICENSE`} target="_blank" rel="noopener">Apache License 2.0</a>. You may use, copy, change and distribute it under that licence. As the licence says, the software is provided &quot;as is&quot;, without warranties or conditions of any kind.
          </p>
          <h2>Running your own copy</h2>
          <p>
            If you deploy SMART CoMM-R, you operate that server and the data on it. You are responsible for keeping it secure, backing it up, getting any consent you need from the people whose data you collect, and meeting the law that applies to you, including Nigeria&apos;s Data Protection Act 2023.
          </p>
          <h2>The mobile app</h2>
          <p>
            The app connects only to the server your organization tells it to. Your organization gives you your account and decides how you may use it. Keep your PIN private, and tell your supervisor if a phone with the app is lost.
          </p>
          <h2>This website</h2>
          <p>
            We aim to keep the information here accurate and current, but it may change without notice. Links to other sites are for convenience; we don&apos;t control them.
          </p>
          <h2>Names and marks</h2>
          <p>
            The SMART CoMM-R name and logo identify this project; please don&apos;t use them in a way that suggests a fork or another product is the official one.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </Container>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/section";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How the SMART CoMM-R website and mobile app handle personal data.",
};

// TODO: have this reviewed before launch, and set the effective date.
const effective = "To be confirmed at launch";

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy." lede={`Effective: ${effective}`} />
      <section className="py-16 sm:py-20">
        <Container className="prose-site max-w-[760px]">
          <p>
            This policy covers two things: this website, and the SMART CoMM-R mobile app and web platform. They handle data very differently, because the software runs on servers that each organization operates for itself.
          </p>

          <h2>This website</h2>
          <h3>What we collect</h3>
          <ul>
            <li>
              <strong>Anonymous usage figures.</strong> We count page views with Vercel Web Analytics, which uses no cookies and does not identify you. We use the totals to report how the site is used.
            </li>
            <li>
              <strong>Server logs.</strong> Our host, Vercel, keeps standard request logs (such as IP address and browser type) for security and reliability, for a limited period.
            </li>
            <li>
              <strong>What you send us.</strong> The contact form opens your own email app; nothing is stored by the website. If you email us, we keep your message and address to answer you.
            </li>
          </ul>
          <h3>What we don&apos;t do</h3>
          <p>We don&apos;t use advertising, tracking cookies or third-party trackers, and we don&apos;t sell or share personal data.</p>

          <h2>The SMART CoMM-R app and platform</h2>
          <p>
            Each organization that uses SMART CoMM-R runs it on its own server. Records captured in the app, including names, locations, photos and GPS points of community members and field workers, are stored on the phone until they sync, and then on <strong>that organization&apos;s server</strong>. The SMART CoMM-R project does not receive this data.
          </p>
          <p>
            The organization running the server decides what is collected and how long it is kept, and is responsible for it under Nigeria&apos;s Data Protection Act 2023. To ask about records held about you, contact the organization that ran the programme in your community.
          </p>
          <h3>Permissions the app asks for</h3>
          <ul>
            <li><strong>Location</strong>, to record where a community or activity is.</li>
            <li><strong>Camera and photos</strong>, to attach pictures to a record.</li>
            <li><strong>Network</strong>, to sync with your organization&apos;s server.</li>
            <li><strong>Notifications</strong>, which Android asks you to allow or refuse. Refusing doesn&apos;t stop the app working.</li>
          </ul>
          <p>Data sent between the app and the server is encrypted in transit (HTTPS). The app works offline and keeps records on the device until they sync.</p>

          <h2>Your rights</h2>
          <p>
            Under the Nigeria Data Protection Act 2023 you can ask for access to, correction of, or deletion of personal data we hold about you, and you can object to how it is used. For this website, write to <a href={`mailto:${site.email}`}>{site.email}</a>. For data in the app, contact the organization that collected it.
          </p>

          <h2>Changes</h2>
          <p>If we change this policy, we&apos;ll update it here and change the effective date above.</p>
        </Container>
      </section>
    </>
  );
}

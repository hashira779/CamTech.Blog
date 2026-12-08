import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How CamTech.Blog handles telemetry, local browser storage, client-side tools, and third-party advertising cookies such as Google AdSense.",
  alternates: { canonical: "/privacy" },
};

/**
 * Privacy policy.
 *
 * Two collection claims were not true of the product and are removed: "reading
 * depth" (nothing measures scroll or completion) and "locally saved bookmarks"
 * (there is no bookmark feature). What is listed now maps to real behaviour:
 * article view counts, quiz attempts stored without an account, and the theme /
 * language / consent values kept in local storage.
 */
export default function PrivacyPolicyPage() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <PageHeader
        width="reading"
        breadcrumbs={[{ label: "Privacy policy" }]}
        eyebrow={<>Legal</>}
        title={<>Privacy policy</>}
        description={<>Effective date: 1 January 2026</>}
      />

      <Container width="reading" as="article" className="pb-16 pt-10 sm:pb-20">
        <section className="space-y-4">
          <p className="text-base leading-relaxed text-foreground">
            CamTech.Blog (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;platform&rdquo;)
            respects user privacy. Our platform does not require registration merely to read news,
            or use online tools.
          </p>
        </section>

        <hr className="my-10 border-t border-border" />

        <section className="space-y-4">
          <h2 className="font-display text-2xl leading-snug tracking-tight text-foreground">
            Information we collect
          </h2>
          <ul className="space-y-4 pl-5 text-base leading-relaxed text-foreground marker:text-muted-foreground">
            <li>
              <strong className="font-semibold">Anonymous telemetry.</strong> Aggregated page views
               used to improve editorial relevance.
            </li>
            <li>
              <strong className="font-semibold">Local browser storage.</strong> Theme preferences
              (dark/light), language preference (English/Khmer), and your cookie consent choice.
            </li>
            <li>
              <strong className="font-semibold">Online tools processing.</strong> File compression,
              QR code generation, and calculator inputs execute strictly client-side on your device
              without uploading files to our servers.
            </li>
          </ul>
        </section>

        <hr className="my-10 border-t border-border" />

        <section className="space-y-4">
          <h2 className="font-display text-2xl leading-snug tracking-tight text-foreground">
            Third-party analytics &amp; monetisation
          </h2>
          <p className="text-base leading-relaxed text-foreground">
            We may partner with privacy-conscious analytics services and standard ad networks such
            as Google AdSense. Third-party vendors use cookies to serve ads based on prior visits.
            You may opt out of personalised advertising by visiting{" "}
            <a
              href="https://www.google.com/ads/settings"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-accent underline-offset-4 hover:underline"
            >
              Google Ads Settings
            </a>
            .
          </p>
          <p className="text-base leading-relaxed text-foreground">
            The cookies and local values behind this are itemised in the{" "}
            <Link href="/cookie-policy" className="text-accent hover:text-foreground">
              cookie &amp; consent policy
            </Link>
            .
          </p>
        </section>

        <hr className="my-10 border-t border-border" />

        <section className="space-y-4">
          <h2 className="font-display text-2xl leading-snug tracking-tight text-foreground">
            Your choices
          </h2>
          <p className="text-base leading-relaxed text-foreground">
            Reading and tool use need no account, so there is no profile to hand out.
            Theme, language and consent live only on your device and are removed when you clear the
            site&rsquo;s stored data. Questions about this policy go to the{" "}
            <Link href="/contact" className="text-accent hover:text-foreground">
              newsroom contact desk
            </Link>
            .
          </p>
        </section>
      </Container>
    </div>
  );
}

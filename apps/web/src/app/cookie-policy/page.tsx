import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Cookie & Consent Policy",
  description:
    "Browser storage keys, preference settings, and third-party advertising cookie disclosures for CamTech.Blog.",
  alternates: { canonical: "/cookie-policy" },
};

/**
 * Cookie & consent policy.
 *
 * The original text said preferences include "offline bookmarks". There is no
 * bookmark feature anywhere in the product, so that item is removed and the
 * list now matches what the site really keeps in your browser: theme, language
 * and the cookie consent choice.
 */
const stored = [
  {
    label: "Appearance",
    value: "Light or dark theme, chosen from the header.",
  },
  {
    label: "Language",
    value: "English or Khmer, so pages open in the language you last read.",
  },
  {
    label: "Consent choice",
    value: "Whether you accepted or declined optional cookies, recorded once per device.",
  },
];

export default function CookiePolicyPage() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <PageHeader
        width="reading"
        breadcrumbs={[{ label: "Cookie & consent policy" }]}
        eyebrow={<>Legal</>}
        title={<>Cookie &amp; consent policy</>}
        description={<>What this site keeps in your browser, and what it does not.</>}
      />

      <Container width="reading" as="article" className="pb-16 pt-10 sm:pb-20">
        <section className="space-y-4">
          <h2 className="font-display text-2xl leading-snug tracking-tight text-foreground">
            What we store
          </h2>
          <p className="text-base leading-relaxed text-foreground">
            CamTech.Blog uses minimal cookies and local storage tokens, used to preserve your
            reading preferences. They stay on your device and are removed when you clear the
            site&rsquo;s browsing data.
          </p>

          <dl className="divide-y divide-border border-y border-border">
            {stored.map((item) => (
              <div key={item.label} className="py-4 sm:flex sm:items-baseline sm:gap-6">
                <dt className="section-label shrink-0 text-muted-foreground sm:w-40">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-base leading-relaxed text-foreground sm:mt-0">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <hr className="my-10 border-t border-border" />

        <section className="space-y-4">
          <h2 className="font-display text-2xl leading-snug tracking-tight text-foreground">
            Third parties
          </h2>
          <p className="text-base leading-relaxed text-foreground">
            We do not deploy invasive third-party fingerprinting trackers. Standard cookies
            utilized by advertising providers (such as Google AdSense) are subject to your consent
            and browser cookie controls.
          </p>
          <p className="text-base leading-relaxed text-foreground">
            The consent banner appears the first time you open the site on a device and records
            your choice there; clearing the site&rsquo;s stored data shows it again. More detail on
            what is collected and why is in the{" "}
            <Link href="/privacy" className="text-accent hover:text-foreground">
              privacy policy
            </Link>
            ; how ad placements are labelled is in the{" "}
            <Link href="/advertising" className="text-accent hover:text-foreground">
              advertising policy
            </Link>
            .
          </p>
        </section>
      </Container>
    </div>
  );
}

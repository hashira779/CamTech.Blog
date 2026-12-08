"use client";

import { useI18n } from "@/lib/i18n";
import { resolveToolGuide } from "@/lib/tool-guides";

/**
 * Shared bilingual guide section for `/cv-builder` and `/tools/[slug]`.
 *
 * Renders the quick-start steps, optional reference explanation/formulas,
 * frequently asked questions, and accuracy/privacy note so every tool page
 * carries useful documentation alongside the interactive widget.
 */
export function ToolGuideSection({ slug, headingId = "tool-guide-title" }: { slug: string; headingId?: string }) {
  const { lang } = useI18n();
  const isKm = lang === "km";
  const resolved = resolveToolGuide(slug, lang);

  if (!resolved) return null;

  return (
    <section className="field-tool-guide" aria-labelledby={headingId}>
      <p className="field-eyebrow">{isKm ? "ការណែនាំរហ័ស" : "How to use this tool"}</p>
      <h2 id={headingId}>{resolved.title}</h2>
      <p>{resolved.intro}</p>
      <ol>
        {resolved.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      {resolved.details && resolved.details.length > 0 && (
        <div className="my-6 space-y-4 rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
            {isKm ? "របៀបគណនា និងព័ត៌មានយោង" : "How it works & practical reference"}
          </h3>
          {resolved.details.map((para) => (
            <p key={para} className="text-sm leading-relaxed text-muted-foreground">
              {para}
            </p>
          ))}
        </div>
      )}

      {resolved.faqs && resolved.faqs.length > 0 && (
        <div className="my-6 space-y-3">
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
            {isKm ? "សំណួរដែលសួរញឹកញាប់" : "Frequently asked questions"}
          </h3>
          <dl className="divide-y divide-border rounded-xl border border-border bg-card">
            {resolved.faqs.map((item) => (
              <div key={item.q} className="space-y-1.5 p-4 sm:p-5">
                <dt className="text-sm font-semibold text-foreground">{item.q}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <aside>
        <strong>{isKm ? "គួរដឹងបន្ថែម" : "Good to know"}</strong>
        <p>{resolved.note}</p>
      </aside>
    </section>
  );
}

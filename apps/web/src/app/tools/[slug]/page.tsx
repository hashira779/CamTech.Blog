import { notFound, permanentRedirect } from "next/navigation";
import { Metadata } from "next";
import { getToolBySlug } from "@/lib/api";
import { NOINDEX_TOOL_SLUGS } from "@/lib/tools-data";
import { ToolPageView } from "@/components/tools/ToolPageView";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  if (resolvedParams.slug === "cv-builder") {
    return {
      title: "Free Khmer & English CV Builder",
      alternates: { canonical: "/cv-builder" },
    };
  }
  const tool = await getToolBySlug(resolvedParams.slug);
  if (!tool) return { title: "Tool Not Found", robots: { index: false, follow: false } };
  const noindex = NOINDEX_TOOL_SLUGS.has(tool.slug);
  return {
    title: `${tool.name} — free online tool`,
    description: tool.description,
    alternates: { canonical: `/tools/${tool.slug}` },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ToolExecutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  if (resolvedParams.slug === "cv-builder") {
    permanentRedirect("/cv-builder");
  }
  const tool = await getToolBySlug(resolvedParams.slug);

  if (!tool) {
    notFound();
  }

  return <ToolPageView tool={tool} />;
}

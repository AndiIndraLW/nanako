import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { workItems } from "@/content/work";
import WorkDetail from "@/components/WorkDetail";
import PageTransition from "@/components/PageTransition";

export function generateStaticParams() {
  return workItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = workItems.find((w) => w.slug === slug);
  if (!item) return {};
  return {
    title: `${item.label.JP} — 柴崎七虹`,
    description: item.caption.JP,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = workItems.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  return (
    <PageTransition key={slug}>
      <WorkDetail index={index} />
    </PageTransition>
  );
}

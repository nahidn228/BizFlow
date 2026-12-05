import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuleRoadmapView } from "@/components/shared/module-roadmap-view";
import { MODULE_SPECS } from "@/lib/module-metadata";

interface ModulePageProps {
  params: Promise<{ module: string }>;
}

export function generateStaticParams() {
  return Object.keys(MODULE_SPECS).map((module) => ({ module }));
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { module } = await params;
  const spec = MODULE_SPECS[module];
  if (!spec) {
    return { title: "Module Not Found" };
  }
  return {
    title: spec.title,
    description: spec.description,
  };
}

export default async function ModulePlaceholderPage({
  params,
}: ModulePageProps) {
  const { module } = await params;
  const spec = MODULE_SPECS[module];
  if (!spec) {
    notFound();
  }
  return (
    <ModuleRoadmapView
      title={spec.title}
      description={spec.description}
      phase={spec.phase}
      capabilities={spec.capabilities}
    />
  );
}

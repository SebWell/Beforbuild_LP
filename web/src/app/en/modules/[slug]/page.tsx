import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuleSlugPage } from "@/components/pages/module-slug-page";
import { getModuleMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  return getModuleMetadata(slug, "en");
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  if (!slug) notFound();
  return <ModuleSlugPage slug={slug} lang="en" />;
}

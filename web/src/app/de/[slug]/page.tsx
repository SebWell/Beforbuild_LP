import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingSlugPage } from "@/components/pages/landing-slug-page";
import { getLandingMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  return getLandingMetadata(slug, "de");
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  if (!slug) notFound();
  return <LandingSlugPage slug={slug} lang="de" />;
}

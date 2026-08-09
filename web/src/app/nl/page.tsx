import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { getHomeMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getHomeMetadata("nl");
}

export default function Page() {
  return <HomePage lang="nl" />;
}

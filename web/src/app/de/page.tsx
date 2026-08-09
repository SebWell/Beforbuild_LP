import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { getHomeMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getHomeMetadata("de");
}

export default function Page() {
  return <HomePage lang="de" />;
}

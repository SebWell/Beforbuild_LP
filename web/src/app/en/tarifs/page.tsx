import type { Metadata } from "next";
import { TarifsPage } from "@/components/pages/tarifs-page";
import { getTarifsMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getTarifsMetadata("en");
}

export default function Page() {
  return <TarifsPage lang="en" />;
}

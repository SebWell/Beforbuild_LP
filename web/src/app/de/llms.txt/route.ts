import { buildLlmsIndex } from "@/lib/llms";

// /de/llms.txt — corpus GEO en de, généré depuis D1.
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await buildLlmsIndex("de"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

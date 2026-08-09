import { buildLlmsIndex } from "@/lib/llms";

// /nl/llms.txt — corpus GEO en nl, généré depuis D1.
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await buildLlmsIndex("nl"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

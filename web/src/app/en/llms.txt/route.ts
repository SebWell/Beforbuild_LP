import { buildLlmsIndex } from "@/lib/llms";

// /en/llms.txt — corpus GEO en en, généré depuis D1.
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await buildLlmsIndex("en"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

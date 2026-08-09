import { buildLlmsIndex } from "@/lib/llms";

// /it/llms.txt — corpus GEO en it, généré depuis D1.
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await buildLlmsIndex("it"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

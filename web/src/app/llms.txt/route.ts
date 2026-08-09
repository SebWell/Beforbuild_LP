import { buildLlmsIndex } from "@/lib/llms";

// /llms.txt — corpus GEO FR (langue par défaut), généré depuis D1.
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await buildLlmsIndex("fr"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

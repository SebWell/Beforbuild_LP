import { buildLlmsIndex } from "@/lib/llms";

// /es/llms.txt — corpus GEO en es, généré depuis D1.
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await buildLlmsIndex("es"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

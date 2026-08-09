import { getCloudflareContext } from "@opennextjs/cloudflare";

// Sert les fichiers média (mp4) avec support des requêtes partielles (Range → 206).
// Le binding ASSETS y répond nativement mais le resolver OpenNext reconstruit la
// réponse sans Range : on passe par ce route /media/... qui relaie depuis ASSETS.
export const dynamic = "force-dynamic";

async function serve(request: Request, path: string[]) {
  const assetPath = "/" + path.join("/");
  const { env } = await getCloudflareContext({ async: true });
  if (!env.ASSETS) {
    return new Response("Not found", { status: 404 });
  }

  const asset = await env.ASSETS.fetch(new URL(assetPath, "https://assets.local"));
  if (asset.status === 404) {
    return new Response("Not found", { status: 404 });
  }

  const type = asset.headers.get("content-type") ?? "application/octet-stream";
  const buffer = new Uint8Array(await asset.arrayBuffer());
  const total = buffer.byteLength;

  const baseHeaders = {
    "content-type": type,
    "accept-ranges": "bytes",
    "cache-control": "public, max-age=3600",
  };

  const range = request.headers.get("range");
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (m && (m[1] !== "" || m[2] !== "")) {
      let start: number;
      let end: number;
      if (m[1] === "") {
        const suffix = parseInt(m[2], 10);
        start = Math.max(0, total - suffix);
        end = total - 1;
      } else {
        start = parseInt(m[1], 10);
        end = m[2] !== "" ? parseInt(m[2], 10) : total - 1;
      }
      if (Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end >= start && end < total) {
        return new Response(buffer.subarray(start, end + 1), {
          status: 206,
          headers: {
            ...baseHeaders,
            "content-range": `bytes ${start}-${end}/${total}`,
            "content-length": String(end - start + 1),
          },
        });
      }
    }
  }

  return new Response(buffer, {
    status: 200,
    headers: { ...baseHeaders, "content-length": String(total) },
  });
}

export async function GET(request: Request, ctx: { params: Promise<{ path: string[] }> }) {
  return serve(request, (await ctx.params).path);
}

export async function HEAD(request: Request, ctx: { params: Promise<{ path: string[] }> }) {
  return serve(request, (await ctx.params).path);
}

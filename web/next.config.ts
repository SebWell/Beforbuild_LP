import type { NextConfig } from "next";

// Langues : FR à la racine, les autres sous /en /es /it /de /nl.
const LANGS = ["en", "es", "it", "de", "nl"];

// Les pages modules sont servies aux URLs historiques /modules/<slug>.html
// (préservation du référencement Google). Rewrites internes → routes Next.
function moduleRewrites() {
  const out: { source: string; destination: string }[] = [];
  for (const lang of ["", ...LANGS]) {
    const prefix = lang ? `/${lang}` : "";
    out.push({
      source: `${prefix}/modules/:slug.html`,
      destination: `${prefix}/modules/:slug`,
    });
  }
  return out;
}

// 301 : module Foncier supprimé → home (FR + langues). www → apex.
function redirects() {
  const out: {
    source: string;
    destination: string;
    permanent: boolean;
    has?: { type: "host"; value: string }[];
  }[] = [];
  for (const lang of ["", ...LANGS]) {
    const prefix = lang ? `/${lang}` : "";
    const home = prefix || "/";
    out.push(
      { source: `${prefix}/modules/foncier.html`, destination: home, permanent: true },
      { source: `${prefix}/modules/foncier`, destination: home, permanent: true },
      // URLs propres (sans .html) → 301 vers la version .html (évite les doublons)
      { source: `${prefix}/modules/:slug([^/.]+)`, destination: `${prefix}/modules/:slug.html`, permanent: true },
    );
  }
  out.push({
    source: "/:path*",
    has: [{ type: "host", value: "www.beforbuild.com" }],
    destination: "https://beforbuild.com/:path*",
    permanent: true,
  });
  return out;
}

// CSP sans nonce (OpenNext/Cloudflare runtime Node : nonce impossible).
// Reprend à l'identique la politique stricte de l'ancien _headers : aucun CDN
// externe, tout self-hosted. data: autorisé pour les images uniquement.
const CSP = [
  "default-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  async rewrites() {
    return moduleRewrites();
  },

  async redirects() {
    return redirects();
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      {
        source: "/photos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/teaser.mp4",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;

// Cloudflare bindings (D1, ASSETS) accessibles en `next dev` via getCloudflareContext().
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();

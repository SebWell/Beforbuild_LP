import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Autorisation explicite des crawlers IA (GEO) + sitemap. Équivalent FR/EN
// de l'ancien robots.txt (tout était déjà permis via "*").
const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "Google-Extended",
  "ClaudeBot",
  "PerplexityBot",
  "Applebot-Extended",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_BOTS, allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

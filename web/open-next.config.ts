import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Site SSR/dynamique depuis D1 — pas de cache incrémental R2 pour l'instant.
export default defineCloudflareConfig({});

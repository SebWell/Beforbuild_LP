// Génère la voix off anglaise ElevenLabs pour chaque scène (public/voiceover/*.mp3).
// Usage : export ELEVENLABS_API_KEY=$(grep ELEVENLABS_API_KEY .env | cut -d= -f2) && node tools/generate-voiceover.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error("ELEVENLABS_API_KEY manquante");
  process.exit(1);
}

const VOICE_ID = "EXAVITQu4vr4xnSDxMaL"; // Rachel
const MODEL_ID = "eleven_multilingual_v2";

const VOICEOVER = {
  hook: {
    text:
      "Property development means managing five professions at once. " +
      "BeForBuild brings them all together on one platform.",
  },
  bilan: {
    text:
      "Track every project with a standardized developer profit plan. " +
      "Revenue, expenses, margin, and real-time cash flow, without the fragile Excel files.",
  },
  contrats: {
    text:
      "Manage contracts, amendments, and service orders, from template to electronic signature. " +
      "Every deadline is tracked automatically.",
  },
  planning: {
    text:
      "Plan with an interactive Gantt chart. " +
      "Critical path, milestones, and proactive alerts keep your project on schedule.",
  },
  documents: {
    text:
      "Every document is read and indexed automatically. " +
      "Ask questions in plain language, get answers with sources.",
  },
  commercial: {
    text:
      "Sell with a dynamic price grid and a buyer CRM. " +
      "Track every reservation, from first contact to the notarial deed.",
  },
  ia: {
    text:
      "And your AI agents can connect directly to your project data " +
      "through the BeForBuild MCP server.",
  },
  cta: {
    text: "See it in action. Book your demo at beforbuild.com",
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const [key, scene] of Object.entries(VOICEOVER)) {
  const out = resolve(ROOT, "public", "voiceover", `${key}.mp3`);
  mkdirSync(dirname(out), { recursive: true });
  console.log(`Génération ${key} (${scene.text.length} chars)...`);

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: "POST",
    headers: {
      "xi-api-key": API_KEY,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text: scene.text,
      model_id: MODEL_ID,
      voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0.3 },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`Échec ${key}: HTTP ${res.status}`, body.slice(0, 300));
    process.exit(1);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(out, buf);
  console.log(`  OK ${out} (${(buf.length / 1024).toFixed(0)} Ko)`);
  await sleep(400);
}

console.log("Voix off terminée.");

export const webExhibitionCase = {
  id: "web-exhibition",
  title: "Web Exhibition",
  eyebrow: "Case study",
  headline: "Three.js art gallery with a room editor and a publishable catalog",
  context:
    "Artists need a public 3D exhibition they can run themselves, with an allowlisted admin to arrange rooms, place artworks, and edit site copy without touching code.",
  built: [
    "Next.js landing, Google-allowlist admin CMS, and catalog API backed by Vercel Blob (local file store in development).",
    "2D layout editor in the admin for arranging rooms and dragging artworks onto walls or the floor, with a 3D preview of the draft.",
    "Shared geometry and placement code, so the Three.js gallery matches the admin plan.",
    "Walkable Three.js exhibition with images, wall videos, 3D sculptures, and an entrance booklet.",
    "Photon Realtime presence that shows other visitors in the gallery. A Redis-backed gate caps concurrent visitors and queues the rest.",
  ],
  stack: [
    "Next.js",
    "TypeScript",
    "Three.js",
    "Vercel Blob",
    "Auth.js",
    "Photon Realtime",
    "Upstash Redis",
    "Gemini",
  ],
  outcome:
    "One pipeline from upload → layout and draft catalog → preview → publish → live 3D gallery. Uploads have size limits, and site copy is kept in English, Russian, Ukrainian, and Hebrew, with Gemini filling in missing translations.",
  repoUrl: "https://github.com/Fox26601/WEB_exibition",
  repoLabel: "View Web Exhibition on GitHub",
} as const;

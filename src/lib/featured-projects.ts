export type FeaturedProject = {
  slug: string;
  name: string;
  summary: string;
  repo: string;
  language?: string;
  highlight?: boolean;
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "WEB_exibition",
    name: "Web Exhibition",
    summary:
      "Walkable Three.js art gallery with a Next.js admin CMS, 2D room layout editor, catalog API, and real-time visitor presence.",
    repo: "Fox26601/WEB_exibition",
    language: "TypeScript",
    highlight: true,
  },
  {
    slug: "SYMP",
    name: "SYMP",
    summary:
      "ERC-20 on Base with a Vercel waitlist landing, Uniswap pool, and a Go payout service.",
    repo: "Fox26601/SYMP",
    language: "Go",
  },
  {
    slug: "Unity_multiplayer",
    name: "Unity Multiplayer",
    summary:
      "Photon Fusion multiplayer coursework — authority, RPCs, spawn/despawn, and synced sessions.",
    repo: "Fox26601/Unity_multiplayer",
    language: "C#",
  },
  {
    slug: "IT-asistant",
    name: "AI Sales Agent",
    summary:
      "AI agent that qualifies Telegram and web leads within tool boundaries, plus an owner Telegram Mini App for orders, escalations, and AI rules.",
    repo: "Fox26601/IT-asistant",
    language: "TypeScript",
  },
];
export const site = {
  name: "Daniil Gorlov",
  title: "Full-Stack Developer",
  tagline:
    "Full-stack developer building web applications and products from idea to production, of any complexity and scale.",
  about:
    "I'm a full-stack developer. I build web applications and products from idea to production, from the interface to the backend, APIs, data, and deployment, and I can take on work of any complexity and scale. From 2019 to 2023 I worked in QA, testing APIs, frontends, and release builds, which shapes how I build and check what I ship. I'm also a game design student at Tiltan College, working with Unity and Unreal.",
  languages: "Fluent in English and Russian. Basic Hebrew.",
  availability:
    "Open to work — full-stack developer roles and web projects · Tel Aviv / remote",
  email: "danila.foxman@gmail.com",
  phone: "+972 50 370 3405",
  linkedin: "https://www.linkedin.com/in/daniilgorlov",
  githubUsername: "Fox26601",
  githubUrl: "https://github.com/Fox26601",
  location: "Tel Aviv, Israel",
  resumePath: "/resume/Daniil_Gorlov_CV.pdf",
  resumeFileName: "Daniil_Gorlov_CV.pdf",
  experience: [
    {
      role: "Private web product",
      company: "",
      period: "Mar 2026 – Present",
      bullets: [
        "Built a web product as one Go HTTP service, a React and TypeScript single-page app, and one PostgreSQL database. The same process serves the SPA.",
        "Carried the product through staged rebuilds: a Ruby service, a JSON file store, then Go and PostgreSQL as the source of truth.",
        "Moved the codebase toward a modular monolith: identity, catalog, media, live, chat, billing, booking, payouts, notifications, and AI in one deploy.",
        "Shipped the production stack on Render, PostgreSQL, Bunny storage and streaming, and Cloudflare, with payment webhooks and session, CSRF, and captcha checks.",
        "Used Cursor coding agents with repository rules, then merged that work through pull requests. The product also runs booking and request assistants that escalate unanswered questions to an operator.",
      ],
      note: "I cannot name the product because it is in the adult industry and I am under NDA.",
    },
    {
      role: "Game Design student",
      company: "Tiltan College, Haifa",
      period: "Sep 2024 – Present",
      outcome:
        "Building Unity and Unreal projects with a focus on OOP and game design patterns.",
    },
    {
      role: "Game tester",
      company: "Memory Lost",
      period: "Mar – Jun 2023",
      outcome:
        "Acceptance-tested pre-release builds and filed reproducible bug reports.",
    },
    {
      role: "QA Engineer",
      company: "Pik-Arenda",
      period: "2021 – 2023",
      outcome:
        "Manual API/frontend coverage plus Selenium plans for automation cycles.",
    },
    {
      role: "QA Manager",
      company: "Ylab",
      period: "2020 – 2021",
      outcome:
        "Designed the testing workflow, hired into the team, and set delivery standards.",
    },
    {
      role: "QA Engineer",
      company: "Chestnoe slovo",
      period: "2019 – 2020",
      outcome:
        "Revived automated Python tests and helped ship release-build automation.",
    },
  ],
} as const;

export type ExperienceItem = (typeof site.experience)[number];
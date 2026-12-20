import type { Site, Metadata, Socials, Now, About } from "@types";

export const SITE: Site = {
  NAME: "Matias Tupper",
  EMAIL: "matias.a.tupper@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Matias Tupper, software engineer. Projects, a dev journal, and the games and graphics I make for fun.",
};

export const TAGLINE = "Software engineer, Oregon State '26";

// Paragraphs under your name on the home page. Leave empty to hide.
export const INTRO: string[] = [];

// The "Now" card on the home page. Set to null to hide it.
export const NOW: Now | null = {
  TITLE: "Guitar companion app",
  STATUS: "building",
  DESCRIPTION:
    "Right now I'm building a guitar app so I stop forgetting how to tune for Nick Drake songs. Each song I'm learning saves its tuning, and the tuner tunes straight to it.",
  BUILT_WITH: "Expo · TypeScript · Claude Code",
};

export const BLOG: Metadata = {
  TITLE: "Journal",
  DESCRIPTION: "A collection of posts about my journey as a developer.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PLAY: Metadata = {
  TITLE: "Play",
  DESCRIPTION: "Game dev and graphics projects I work on for fun.",
};

export const ABOUT_PAGE: Metadata = {
  TITLE: "About",
  DESCRIPTION: "About Matias Tupper.",
};

export const REVIEWS: Metadata = {
  TITLE: "Watched & read",
  DESCRIPTION: "Short reviews of movies and books.",
};

// About page text. Empty strings and empty lists are hidden.
// Portrait photos: drop images into src/assets/about/ (they cycle in file-name order).
export const ABOUT: About = {
  INTRO: [],
  OFF_THE_CLOCK: [
    { LABEL: "guitar", TEXT: "" },
    { LABEL: "game dev", TEXT: "" },
    { LABEL: "graphics", TEXT: "" },
  ],
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my projects, with links to repositories and demos.",
};

export const SOCIALS: Socials = [
  { 
    NAME: "instagram",
    HREF: "https://www.instagram.com/matitupper/",
  },
  { 
    NAME: "github",
    HREF: "https://github.com/matupper"
  },
  { 
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/matias-tupper",
  }
];

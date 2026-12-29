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
export const INTRO: string[] = [
  "I like building things that solve problems I've run into myself. The best moment of my degree was showing Jam Sesh, my capstone app for finding house shows, at the engineering expo and having strangers ask how they could sign up. I'm chasing that feeling in whatever I work on next.",
  "Most of what I build now starts as a conversation with Claude. I used to jump straight in and figure it out as I went. Now I start with a plan and a real research phase, and then build.",
];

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
  INTRO: [
    "I was born in Canada and have naturalized citizenship in Chile and the United States, so a fun fact about me is that I'm a citizen of three countries. 🇺🇸 🇨🇦 🇨🇱",
    "I grew up on computers, mostly because of video games, and I've always wanted to know how they work. Lately I've been reading more and going on a walk every morning. Most of my free time goes to my friends, who mean a lot to me.",
  ],
  OFF_THE_CLOCK: [
    { LABEL: "guitar", TEXT: "Learning Nick Drake and Elliott Smith songs, which means a lot of alternate tunings." },
    { LABEL: "game dev", TEXT: "Working on Hunter Hunted and UVG. Games like Outer Wilds are why I want to make my own, and someday I'd like to do it full time as an indie dev." },
    { LABEL: "graphics", TEXT: "Where engineering meets art. I got pulled in by physics and simulation, and by how strange it is that we can recreate the way we experience the universe inside a computer." },
    { LABEL: "truck", TEXT: "A year ago I bought a 1985 Nissan 720 pickup and started restoring it. The goal is to get it running perfectly and upgrade it a little, so it can be my daily driver and take me camping." },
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

// Tune Book (iOS app) privacy and support pages. Swap to the app's own inbox once it exists.
export const TUNEBOOK = {
  EMAIL: SITE.EMAIL,
  UPDATED: "December 29, 2026",
};

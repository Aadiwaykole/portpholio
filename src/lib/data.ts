// All the text on the site lives here. Edit this file to update the portfolio:
// no need to touch the components.

export const profile = {
  name: "Aditya Waykole",
  title: "Full-Stack & AI Developer",
  location: "Pune, Maharashtra, India",
  email: "adityawaykole494@gmail.com",
  photo: "/aditya.jpeg",
  intro:
    "Final-year B.E. student in Artificial Intelligence and Machine Learning. I build full-stack web apps and AI-powered tools, from React and Next.js front ends to Node.js and FastAPI back ends with LLMs and RAG.",
};

export const links = {
  github: "https://github.com/Aadiwaykole",
  linkedin: "https://www.linkedin.com/in/adityawaykole/",
  leetcode: "https://leetcode.com/u/aadi_waykole/",
};

export const about = [
  "I am a final-year B.E. student specializing in Artificial Intelligence and Machine Learning at PES Modern College of Engineering, Pune. My coursework gave me a base in data structures, algorithms, DBMS, operating systems and computer networks, and I practise problem-solving regularly in C++.",
  "Most of my time goes into full-stack development: designing REST APIs, modelling data in PostgreSQL and MongoDB, and building typed front ends with React, Next.js and TypeScript. I care about the parts users never see, such as background jobs, input validation, error handling and tests.",
  "I am especially interested in integrating AI into real products. I have built a retrieval-augmented generation (RAG) assistant that answers questions about videos with timestamped sources, and a GitHub analytics platform that uses an LLM to summarise a developer's growth from their own data.",
  "My goal is to work as a software engineer, building reliable, production-ready applications and solving meaningful technical problems.",
];

export type SkillGroup = {
  title: string;
  icon: "frontend" | "backend" | "database" | "cs" | "ai" | "tools";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: "backend",
    skills: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs"],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["PostgreSQL", "MongoDB", "SQL", "Prisma ORM"],
  },
  {
    title: "AI Technologies",
    icon: "ai",
    skills: ["Large Language Models", "Retrieval-Augmented Generation (RAG)", "LangChain", "OpenRouter", "AI API Integration"],
  },
  {
    title: "Programming & CS",
    icon: "cs",
    skills: ["C++", "Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    title: "Developer Tools",
    icon: "tools",
    skills: ["Git", "GitHub", "Docker", "NextAuth", "Neon"],
  },
];

export type Project = {
  name: string;
  tagline: string;
  status: "completed" | "in-progress";
  problem: string;
  features: string[];
  tech: string[];
  github?: string; // leave out until the repository is public
  demo?: string; // add only when a real deployed URL exists
  images?: { src: string; alt: string; width: number; height: number }[]; // real screenshots only
  note?: string; // short extra line, e.g. testing or current progress
  freelance?: boolean; // real client work: shows a "Freelance · Client project" badge
};

export const projects: Project[] = [
  {
    name: "MeetMind: AI Video Assistant with RAG",
    tagline: "Turn any meeting or video into notes you can chat with.",
    status: "completed",
    problem:
      "Finding one decision or action item in a long meeting recording means re-watching it. MeetMind transcribes the video, extracts what matters and answers questions with links to the exact moment.",
    features: [
      "Paste a YouTube link or upload a recording (MP4, MKV, MP3, WAV and more, up to 500 MB)",
      "Local Whisper transcription with timestamps; Hindi / Hinglish translated to English",
      "Structured summary: action items (task, owner, deadline), key decisions and open questions",
      "RAG chat that answers only from the transcript and cites numbered sources; every timestamp seeks the video",
      "Background jobs with live progress, and a PDF report export",
    ],
    tech: ["Python", "FastAPI", "LangChain", "Whisper", "Chroma", "Groq LLM", "React", "TypeScript", "Tailwind CSS", "Docker"],
    github: "https://github.com/Aadiwaykole/meetmind-",
    images: [
      {
        src: "/projects/meetmind.png",
        alt: "MeetMind showing a processed meeting: summary, action items and the transcript with timestamps",
        width: 1920,
        height: 1290,
      },
      {
        src: "/projects/meetmind-chat.png",
        alt: "MeetMind chat answering a question with numbered, clickable timestamp citations",
        width: 1920,
        height: 1290,
      },
    ],
    note: "98 automated tests (77 backend, 21 frontend).",
  },
  {
    name: "YashaCAM CCTV Services: Business Website",
    tagline: "Multi-page website for a CCTV installation company in Pune.",
    status: "completed",
    freelance: true,
    problem:
      "A local security business needed a professional online presence where customers can browse its services and products and request a quotation.",
    features: [
      "Multi-page site: home, a services overview with 9 dedicated service pages, product catalogue, solutions by property type, projects gallery, about, contact and privacy pages",
      "Quotation form that prepares a WhatsApp enquiry to the business",
      "Hero photo slideshow, project photo gallery, and a dark / light theme",
      "Responsive design for mobile and desktop",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Render"],
    github: "https://github.com/Aadiwaykole/YashaCam_service",
    demo: "https://yashacam-service.onrender.com/",
    images: [
      {
        src: "/projects/yashacam-home.webp",
        alt: "YashaCAM homepage with a full-width CCTV camera photo and the headline 'Industrial security. Reliable surveillance. Every day.'",
        width: 1848,
        height: 953,
      },
      {
        src: "/projects/yashacam-services.webp",
        alt: "YashaCAM services section with photo cards for CCTV installation, video door phones and home automation",
        width: 1843,
        height: 955,
      },
      {
        src: "/projects/yashacam-reviews.webp",
        alt: "YashaCAM projects page showing customer reviews from Google",
        width: 1846,
        height: 896,
      },
    ],
  },
  {
    name: "DevBuild",
    tagline: "Developer growth insights from your GitHub activity.",
    status: "completed",
    problem:
      "A GitHub profile lists repositories and a contribution grid, but doesn't show what a developer actually works with or how they have grown. DevBuild analyses a developer's own repositories and commits to answer that.",
    features: [
      "Sign in with GitHub (NextAuth); the GitHub access token is stored encrypted (AES-256-GCM)",
      "Queued background sync: a separate worker imports repositories, commits, languages and dependencies into PostgreSQL",
      "Dashboard with commit activity, a monthly development timeline and language breakdown charts",
      "Per-repository analysis: detected technologies, architecture, dependencies and a health checklist (README, tests, Docker, CI/CD)",
      "AI insights via OpenRouter: development focus, strongest skill and next learning area, based only on the synced data",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NextAuth", "Prisma", "PostgreSQL (Neon)", "GitHub API", "OpenRouter"],
    github: "https://github.com/Aadiwaykole/DevBuild",
  },
  {
    name: "HelpHand",
    tagline: "A voice-first neighbourhood help network.",
    status: "in-progress",
    problem:
      "Elderly people and low-literacy users often can't use typing-heavy apps to ask for small, everyday help. HelpHand lets them speak a request in their own language and connects them with a verified volunteer nearby.",
    features: [
      "Three roles: requester, volunteer and admin; volunteers must be approved by an admin",
      "Voice requests in the user's own language, turned into structured requests by AI (planned)",
      "Matching with nearby volunteers (planned)",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    note: "In progress: the Express API and MongoDB models are built; authentication is next.",
  },
  {
    name: "Multi-Agent AI Research Assistant",
    tagline: "Autonomous research agents that search, read, write and self-review.",
    status: "in-progress",
    problem:
      "Researching a topic means searching, opening many articles and summarising them by hand. This system splits that work between AI agents that each do one job.",
    features: [
      "Takes a research topic and searches the live web",
      "Scrapes the full text of the top articles",
      "Writes a structured research report from the collected sources",
      "A critic step reviews the report and points out weaknesses",
    ],
    tech: ["Python", "LangChain", "OpenAI API", "Tavily Search", "BeautifulSoup"],
    note: "In progress.",
  },
];

export type EducationEntry = {
  level: string; // short label shown above the title
  title: string;
  field?: string;
  institution: string;
  place: string;
  badge: { label: string; kind: "status" | "score" }; // "Final year" or a percentage
};

// Newest first. Years are left out on purpose.
export const education: EducationEntry[] = [
  {
    level: "Undergraduate",
    title: "Bachelor of Engineering (B.E.)",
    field: "Artificial Intelligence and Machine Learning",
    institution: "PES Modern College of Engineering",
    place: "Pune, Maharashtra",
    badge: { label: "Final year", kind: "status" },
  },
  {
    level: "Class 12",
    title: "Higher Secondary Certificate (HSC)",
    institution: "Shivaji College",
    place: "Hingoli, Maharashtra",
    badge: { label: "83.67%", kind: "score" },
  },
  {
    level: "Class 10",
    title: "Secondary School Certificate (SSC)",
    institution: "Sant Shivram Maharaj Madhyamik Vidyalay",
    place: "Bhandara, Maharashtra",
    badge: { label: "82.83%", kind: "score" },
  },
];

// Data Structures & Algorithms. Everything here comes from the public repositories linked below.
// Each featured problem names the technique the committed solution actually uses.
const dsaRepo = "https://github.com/Aadiwaykole/DS-Algo";

export const dsa = {
  intro:
    "I practise data structures and algorithms in C++ and commit my solutions to GitHub. I focus on recognising patterns, starting from a working solution and then improving its time and space complexity.",
  repos: [
    {
      name: "DS-Algo",
      description: "50+ LeetCode problems solved in C++, synced to GitHub as I solve them.",
      href: dsaRepo,
    },
    {
      name: "DSA",
      description: "Day-by-day course practice: sorting, binary search, prefix sums, 2D arrays, strings, recursion and STL.",
      href: "https://github.com/Aadiwaykole/DSA",
    },
  ],
  topics: [
    "Arrays & Hashing",
    "Two Pointers",
    "Sliding Window",
    "Binary Search",
    "Prefix Sum",
    "Sorting",
    "Linked Lists",
    "Strings",
    "Matrices",
    "Recursion",
    "Greedy",
    "C++ STL",
  ],
  problems: [
    { name: "Longest Substring Without Repeating Characters", technique: "Sliding window + last-seen index", folder: "3-longest-substring-without-repeating-characters" },
    { name: "Max Consecutive Ones III", technique: "Variable-size sliding window", folder: "1046-max-consecutive-ones-iii" },
    { name: "Koko Eating Bananas", technique: "Binary search on the answer", folder: "907-koko-eating-bananas" },
    { name: "Product of Array Except Self", technique: "Prefix & suffix products, O(1) extra space", folder: "238-product-of-array-except-self" },
    { name: "Sort Colors", technique: "Dutch national flag (three pointers)", folder: "75-sort-colors" },
    { name: "Find the Duplicate Number", technique: "Floyd's cycle detection (slow / fast pointers)", folder: "287-find-the-duplicate-number" },
  ].map((p) => ({ ...p, href: `${dsaRepo}/tree/main/${p.folder}` })),
};

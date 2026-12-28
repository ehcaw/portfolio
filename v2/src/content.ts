import catdoc1 from "./images/catdoc1.jpg";
import catdoc2 from "./images/catdoc2.jpg";
import dashi1 from "./images/dashi1.jpg";
import dashi2 from "./images/dashi2.jpg";
import dashi3 from "./images/dashi3.jpg";
import lsclear from "./images/lsclear.jpg";
import splat1 from "./images/splat1.jpg";
import splat2 from "./images/splat2.jpg";
import splat3 from "./images/splat3.jpg";

export interface Shot {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface Entry {
  /** Used in the URL: /#dashi opens the page with Dashi unfolded */
  id: string;
  name: string;
  /** Small text under the name */
  when?: string;
  /** Always shown: one short sentence */
  line: string;
  /** Shown when opened: a sentence or two */
  more: string;
  stack: string;
  shots?: Shot[];
  site?: string;
  github?: string;
}

export const links = [
  { label: "Email", text: "ryannguyenc@gmail.com", href: "mailto:ryannguyenc@gmail.com" },
  { label: "GitHub", text: "ehcaw", href: "https://github.com/ehcaw" },
  { label: "LinkedIn", text: "ryannguyenc", href: "https://linkedin.com/in/ryannguyenc" },
  { label: "Twitter", text: "@wachie", href: "https://twitter.com/wachie" },
];

export const headline = "I'm a software engineer at Mintlify.";

export const intro = "I like startups, dev tools and photography. Online I go by wache.";

export const work: Entry[] = [
  {
    id: "mintlify",
    name: "Mintlify",
    when: "2025 - Present",
    line: "Backend services and AI features for the docs platform.",
    more: "I work on the services behind the platform and the AI that helps people write, maintain and use their docs.",
    stack: "TypeScript, Claude Code, LLM integrations",
  },
  {
    id: "amazon",
    name: "Amazon",
    when: "May - Aug 2025",
    line: "Interned on Search, tracking where ML features come from.",
    more: "I built lineage for the Offline Feature Store: a parser that traces how each feature was made, a Scala API to query it, and a dashboard that graphs it.",
    stack: "Scala, Python, TypeScript, Next.js, D3.js, AWS Neptune",
  },
  {
    id: "tutoring",
    name: "The Tutoring Center",
    when: "2024 - 2025",
    line: "Built their app for sessions and student records.",
    more: "I worked directly with the staff and took it from idea to deployment.",
    stack: "Next.js, TypeScript, Supabase",
  },
  {
    id: "petanano",
    name: "Petanano",
    when: "June - Sep 2023",
    line: "Wrote the algorithms that move robot arms.",
    more: "My patented gradient descent algorithm optimized arm movements by 50%. I also built the 3 and 4 link arms it ran on.",
    stack: "Python, NumPy, PyTorch, Dynamixel SDK",
  },
];

export const projects: Entry[] = [
  {
    id: "postcard",
    name: "Postcard",
    when: "In progress",
    line: "Your agent makes a page, you get a link to send.",
    more: "An MCP server for publishing what agents make. Pages start private, and nothing goes public until you confirm it.",
    stack: "TypeScript, MCP, Cloudflare Workers, D1, R2, WorkOS",
    site: "https://usepostcard.app",
    github: "https://github.com/ehcaw/postcard",
  },
  {
    id: "ricochet",
    name: "Ricochet",
    when: "In progress",
    line: "An iPhone camera that shoots like a Ricoh GR.",
    more: "Film looks run live in the viewfinder, at about 3 ms a frame, and the saved photo matches what you saw.",
    stack: "Swift, AVFoundation, Core Image, Metal",
  },
  {
    id: "dashi",
    name: "Dashi",
    when: "CalHacks AI 2025",
    line: "A voice assistant that remembers what you tell it.",
    more: "A desktop app that learns from your conversations and uses MCP tools to get things done.",
    stack: "Letta, Groq Whisper, Tauri, MCP",
    shots: [
      { src: dashi1, alt: "Dashi running on a laptop, introducing itself", w: 1800, h: 1011 },
      { src: dashi2, alt: "Dashi's idle, standby and active states", w: 1800, h: 1012 },
      { src: dashi3, alt: "Dashi's chat window on a Mac desktop", w: 1800, h: 1014 },
    ],
    github: "https://github.com/ehcaw/dashi",
  },
  {
    id: "splat",
    name: "Splat",
    line: "A CLI that debugs your Python errors.",
    more: "It reads the stack trace, runs your files, and suggests the edit.",
    stack: "Python, Groq, Fetch.ai",
    shots: [
      { src: splat1, alt: "Splat title slide: bugs go splat within the terminal", w: 1272, h: 716 },
      { src: splat2, alt: "Diagram of Splat mapping relationships between files", w: 1156, h: 648 },
      { src: splat3, alt: "Splat explaining an error in the terminal and offering a fix", w: 1800, h: 789 },
    ],
    github: "https://github.com/ehcaw/splat",
  },
  {
    id: "catdoc",
    name: "CatDoc",
    when: "HackDavis 2025",
    line: "A CLI that keeps your docs up to date.",
    more: "It writes docs for your whole codebase, then only redoes the files that change.",
    stack: "Ink, Gemini 2.5 Pro",
    shots: [
      { src: catdoc1, alt: "CatDoc's menu, drawn with ASCII cats", w: 1800, h: 1020 },
      { src: catdoc2, alt: "CatDoc answering questions about a codebase in the terminal", w: 1800, h: 1008 },
    ],
    github: "https://github.com/ehcaw/catdoc",
  },
  {
    id: "lsclear",
    name: "LSClear",
    line: "A Python IDE in your browser.",
    more: "Write and run Python in a tab. Your files are there when you come back.",
    stack: "Next.js, Monaco, FastAPI, Neon",
    shots: [{ src: lsclear, alt: "LSClear editor with a file tree, a Python file and a terminal", w: 1800, h: 1150 }],
    github: "https://github.com/ehcaw/lsclear",
  },
];

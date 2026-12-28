import catdoc1 from "./images/catdoc1.jpg";
import catdoc2 from "./images/catdoc2.jpg";
import dashi1 from "./images/dashi1.jpg";
import dashi2 from "./images/dashi2.jpg";
import dashi3 from "./images/dashi3.jpg";
import lsclear from "./images/lsclear.jpg";
import shelly1 from "./images/shelly1.jpg";
import shelly2 from "./images/shelly2.jpg";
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
  /** The 30-second version: one sentence */
  line: string;
  /** The middle version adds this paragraph */
  more: string;
  /** The full version adds everything below */
  how: string[];
  stack: string;
  shots?: Shot[];
  github?: string;
}

export const links = [
  { label: "Email", text: "ryannguyenc@gmail.com", href: "mailto:ryannguyenc@gmail.com" },
  { label: "GitHub", text: "ehcaw", href: "https://github.com/ehcaw" },
  { label: "LinkedIn", text: "ryannguyenc", href: "https://linkedin.com/in/ryannguyenc" },
  { label: "Twitter", text: "@wacheeeee", href: "https://twitter.com/wacheeeeee" },
];

export const headline = "I'm a backend AI engineer at Mintlify.";

export const intro =
  "Hi, I'm Ryan, or wache online. I recently graduated from San Jose State, and I'm into startups, dev tools, photography, environmental impact, and ai augmentation as opposed to replacement.";

export const work: Entry[] = [
  {
    id: "mintlify",
    name: "Mintlify",
    when: "2025 - Present",
    line: "I'm a backend AI engineer, building core product features and new AI capabilities.",
    more: "I work across the whole product: the backend services that power the documentation platform, and the AI features that change how people create, maintain and use their docs. Shipping fast, wearing many hats, and building things developers actually use every day.",
    how: [
      "Build and maintain the backend services behind the documentation platform",
      "Develop AI features for creating, maintaining and interacting with documentation",
      "Contribute to both existing features and greenfield AI projects",
    ],
    stack: "TypeScript, Claude Code, LLM integrations",
  },
  {
    id: "amazon",
    name: "Amazon",
    when: "May - Aug 2025",
    line: "I interned on the Search team and built a system that tracks where features in the Offline Feature Store come from.",
    more: "It's called feature lineage: when a feature gets transformed, you can look up how. This was on the Search Data Platform team, and it taught me a lot about systems at scale and the importance of observability.",
    how: [
      "Developed a parsing algorithm and data model to track feature transformations",
      "Automated the CI/CD pipeline so lineage refreshes whenever a model updates",
      "Created a Scala API for querying lineage",
      "Created a NextJS dashboard that draws the lineage graphs",
    ],
    stack: "React, Next.js, D3.js, Python, Scala, TypeScript, AWS Neptune, S3, Lambda, Amazon Pipelines",
  },
  {
    id: "tutoring",
    name: "The Tutoring Center",
    when: "2024 - 2025",
    line: "I built the web app they use to manage tutoring sessions and student records.",
    more: "My first experience working with customers so intimately. I learned how to develop with their needs and pain points in mind.",
    how: [
      "Took responsive web apps from concept to deployment",
      "Worked closely with stakeholders to implement what they needed",
      "Maintained and optimized the existing codebase",
    ],
    stack: "Next.js, React, TypeScript, Supabase",
  },
  {
    id: "petanano",
    name: "Petanano",
    when: "June - Sep 2023",
    line: "I wrote the gradient descent and reverse kinematics algorithms that move robot arms.",
    more: "My first robotics experience. It was really rewarding to see my software working in the real world as opposed to strictly on a screen.",
    how: [
      "Optimized arm movements by 50% with a patented gradient descent algorithm",
      "Developed 3 and 4 link arms with Dynamixel motors and 3D printed limbs",
      "Created a CLI to mock arm movements and test algorithms on a 3D plane",
    ],
    stack: "Python, NumPy, PyTorch, Matplotlib, Dynamixel SDK",
  },
];

export const projects: Entry[] = [
  {
    id: "dashi",
    name: "Dashi",
    when: "CalHacks AI 2025",
    line: "A desktop app that's basically a better Siri with actual memory.",
    more: "Siri forgets everything immediately. This one learns from your conversations, and it can use tools to actually do things.",
    how: [
      "A Letta agent handles inference and persistent memory",
      "Groq Whisper does speech-to-text",
      "There's a chat window for when you don't want to talk",
      "MCPs like Exa give it tools",
    ],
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
    line: "A Python CLI for agentic debugging that actually suggests fixes.",
    more: "Debugging is tedious, and I wanted something that could suggest actual fixes instead of just finding problems. Splat reads your trace logs, runs your files, and proposes code edits.",
    how: [
      "Analyzes trace logs from Python applications",
      "Executes files to understand the problem",
      "Groq does the bug analysis, FetchAI the edit suggestions",
      "Works as an agent, so it can iterate on a fix",
    ],
    stack: "Python, Groq, FetchAI",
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
    line: "A CLI that writes documentation for your codebase and keeps it current.",
    more: "Documentation is always outdated. CatDoc reads your entire codebase, writes the docs, and only updates them when files actually change.",
    how: [
      "Gemini 2.5's massive context window takes in whole codebases",
      "File hashes decide which docs need regenerating",
      "A chatbot answers questions about your code once it's indexed",
      "The terminal interface is built with Ink React",
    ],
    stack: "Ink React, Gemini 2.5 Pro",
    shots: [
      { src: catdoc1, alt: "CatDoc's menu, drawn with ASCII cats", w: 1800, h: 1020 },
      { src: catdoc2, alt: "CatDoc answering questions about a codebase in the terminal", w: 1800, h: 1008 },
    ],
    github: "https://github.com/ehcaw/catdoc",
  },
  {
    id: "documix",
    name: "Documix",
    line: "Chat with any documentation instead of endlessly scrolling through it.",
    more: "Give it a URL or local files, it indexes them, and then you can ask for what you actually need.",
    how: [
      "Docs are embedded with Nomic and indexed in Upstash Vector for semantic search",
      "Redis rate limiting prevents abuse",
      "Answers can come from OpenAI, Groq or Ollama",
    ],
    stack: "Next.js, Redis, Upstash Vector, Nomic, OpenAI, Groq, Ollama",
    github: "https://github.com/ehcaw/documix",
  },
  {
    id: "lsclear",
    name: "LSClear",
    line: "A Python IDE in the browser, for when you just need to code without installing anything.",
    more: "A full Python environment that runs in a tab and keeps your files between sessions.",
    how: [
      "Monaco Editor handles the editing",
      "FastAPI on a Digital Ocean instance executes the code",
      "Cloudflare tunnels route the API",
      "Files are stored in NeonDB so they persist",
    ],
    stack: "Next.js, Monaco, FastAPI, Digital Ocean, Cloudflare tunnels, NeonDB",
    shots: [{ src: lsclear, alt: "LSClear editor with a file tree, a Python file and a terminal", w: 1800, h: 1150 }],
    github: "https://github.com/ehcaw/lsclear",
  },
  {
    id: "shelly",
    name: "Shelly",
    line: "A chatbot and code editor that live in your terminal.",
    more: "Sometimes the terminal is all you need. I wanted to see how much I could fit into a TUI.",
    how: [
      "Textual draws the interface",
      "A simple but functional code editor sits next to the chat",
      "Basic AI agent features help with the code",
    ],
    stack: "Python, Textual",
    shots: [
      { src: shelly2, alt: "Shelly's code editor with a file explorer and assistant panel", w: 1800, h: 1072 },
      { src: shelly1, alt: "Shelly's chat view with a conversation history", w: 1800, h: 1070 },
    ],
    github: "https://github.com/ehcaw/shelly",
  },
  {
    id: "pointer",
    name: "Pointer",
    when: "In progress",
    line: "A Notion clone I'm building because I don't want to pay for Notion Pro.",
    more: "Paying $10/month for notes feels ridiculous, and I wanted to learn desktop development. It's getting blocks, databases and pages, plus AI writing help that's actually useful.",
    how: [
      "Tiptap and NextJS make up the editor",
      "Convex syncs between devices in real time",
      "Tauri turns it into a proper desktop app",
      "AI SDK does content generation and suggestions",
    ],
    stack: "Next.js, TypeScript, Tauri, Convex, AI SDK",
    github: "https://github.com/ehcaw/pointer",
  },
  {
    id: "elitecode",
    name: "EliteCode",
    when: "SFHacks 2023",
    line: "Practice explaining coding interview answers out loud.",
    more: "Coding interviews are hard enough without fumbling through explanations. This helps you practice the talking part and gives you feedback on it.",
    how: [
      "Whisper transcribes your explanation",
      "OpenAI 3.5 Turbo analyzes it and gives feedback",
      "ElevenLabs reads the response back",
    ],
    stack: "Next.js, Whisper, OpenAI 3.5 Turbo, ElevenLabs",
    github: "https://github.com/ehcaw/sfhacks",
  },
];

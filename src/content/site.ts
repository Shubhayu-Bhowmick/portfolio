// Everything the home page says about the work, in one place.

export type Project = {
  slug: string;
  name: string;
  /** One line, shown on the reel. */
  kind: string;
  summary: string;
  /** The decision behind it: what makes it interesting. */
  decision: string;
  tags: string[];
  live?: string;
  code?: string;
  image: string;
  imageAlt: string;
  /** The project's own colour, behind its screenshot. */
  panel: string;
  /** Text colour on that panel. */
  ink: string;
  stats: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "opendes",
    name: "OpenDes",
    kind: "An AI website builder for small businesses",
    summary:
      "Describe your shop, clinic or class in one message. OpenDes designs a site made for it, in Hindi or English, and publishes it free.",
    decision:
      "It settles an art direction before writing a line of code, then checks its own page for the signs of a generated site.",
    tags: ["Next.js", "Vercel AI SDK", "Claude and Gemini", "Postgres"],
    code: "https://github.com/Shubhayu-Bhowmick/OpenDes",
    image: "/work/opendes.jpg",
    imageAlt: "The OpenDes landing page: A beautiful website doesn't have to be expensive.",
    panel: "#151833",
    ink: "#f1f2ee",
    stats: [
      { value: "1 message", label: "from your description to a designed site" },
      { value: "2 languages", label: "Hindi and English, or both on one page" },
      { value: "₹0", label: "to publish, your own domain included" },
    ],
  },
  {
    slug: "model-canary",
    name: "Model Canary",
    kind: "A regression test suite for hosted LLMs",
    summary:
      "It runs a fixed set of prompts against several models on a schedule, scores the answers with code, and flags the moment their behaviour quietly moves.",
    decision:
      "Open-weights models that can't change run beside the real ones, so a drop in score points at the model, not the test.",
    tags: ["LLM evals", "Control group", "Scheduled runs"],
    live: "https://model-canary.vercel.app",
    code: "https://github.com/Shubhayu-Bhowmick/model-canary",
    image: "/work/canary.jpg",
    imageAlt: "The Model Canary overview: Hosted models change without a version bump.",
    panel: "#4b5a46",
    ink: "#f1f2ee",
    stats: [
      { value: "3 models", label: "tested every 6 hours" },
      { value: "0 judges", label: "answers are scored by code, not by another model" },
      { value: "1 control", label: "a group of models whose weights can't change" },
    ],
  },
  {
    slug: "still-true",
    name: "Still True",
    kind: "A checker for documentation drift",
    summary:
      "Describe your stack, and it pulls checkable claims from each vendor's own docs, then re-checks them every night.",
    decision: "The model only finds the claims. Code decides whether they still hold.",
    tags: ["Docs drift", "Claim extraction", "Nightly checks"],
    live: "https://stilltrue-kappa.vercel.app",
    code: "https://github.com/shubhayu-bhowmick/still-true",
    image: "/work/still-true.jpg",
    imageAlt: "The Still True home page: You already believe things about your stack that stopped being true.",
    panel: "#2f45d6",
    ink: "#f1f2ee",
    stats: [
      { value: "Nightly", label: "every claim re-read against its source page" },
      { value: "0 AI verdicts", label: "whether a claim holds is decided by code" },
    ],
  },
  {
    slug: "eight-frames",
    name: "8 Frames",
    kind: "A free course, from one neuron to your own LLM",
    summary:
      "A free, interactive course that goes from one neuron to your own private LLM, running offline on your laptop.",
    decision:
      "Every lesson ends in a live widget and a check, and everything builds toward one real project: a private contract assistant.",
    tags: ["Course", "Python in the browser", "Local LLMs"],
    live: "https://8frames-swart.vercel.app",
    code: "https://github.com/Shubhayu-Bhowmick/Eight-frames",
    image: "/work/eight-frames.jpg",
    imageAlt: "The 8 Frames course map: From one neuron to your own offline LLM.",
    panel: "#e9cf63",
    ink: "#111311",
    stats: [
      { value: "8 modules", label: "one mental model each" },
      { value: "0 setup", label: "Python labs run right in the browser" },
      { value: "1 LLM", label: "yours, offline on your laptop by the end" },
    ],
  },
];

export const principles = [
  {
    title: "Code checks what code can check.",
    body: "A model gets only the judgement calls. In Still True it finds the claims; code decides if they hold.",
  },
  {
    title: "Measure against a control.",
    body: "Canary runs models that can't change beside the ones that can, so a drop points at the right thing.",
  },
  {
    title: "Taste is a step, not a vibe.",
    body: "OpenDes picks an art direction before it writes any code, then looks for the tells of a generated page.",
  },
  {
    title: "Teach with real numbers.",
    body: "Every 8 Frames lesson ends with a widget you can push and a check, not a summary.",
  },
];

export const links = {
  email: "shubhayubhowmick@gmail.com",
  github: "https://github.com/Shubhayu-Bhowmick",
  linkedin: "https://www.linkedin.com/in/shubhayu-bhowmick/",
  x: "https://x.com/kinda_shub",
  dev: "https://dev.to/kinda_shub",
};

const askPrompt =
  "Tell me about Shubhayu Bhowmick (shubhayu.in), an AI engineer from India. What has he built, and what do OpenDes, Model Canary, Still True and 8 Frames say about how he works?";

export const askAi = [
  { name: "ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(askPrompt)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(askPrompt)}` },
  { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${encodeURIComponent(askPrompt)}` },
];

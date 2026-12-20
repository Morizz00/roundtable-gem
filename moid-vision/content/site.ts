/**
 * Single source of truth for every word and link on the site.
 * Everything here comes from the resume.
 */

export const site = {
  name: "Mohammed Abdul Moid",
  wordmark: "MOID.ONE",
  coords: { lat: "17.3859° N", lng: "78.4867° E" }, // Hyderabad
  links: {
    email: "moidabdul56@gmail.com",
    github: "https://github.com/Morizz00",
    linkedin: "https://www.linkedin.com/in/mohammed-abdul-moid-04a7b62a1",
    leetcode: "https://leetcode.com/u/TheSmurfAndor/",
    kaggle: "https://www.kaggle.com/mozzyabdul",
    tensortonic: "https://www.tensortonic.com/profile/feapoflaith",
  },
};

export type SectionId =
  | "hero"
  | "map"
  | "roundtableci"
  | "prephelp"
  | "contextiq"
  | "athena"
  | "gradealpha"
  | "forklore"
  | "research"
  | "freelance"
  | "about"
  | "contact"
  | "end";

export type Stat = { value: number; decimals?: number; prefix?: string; suffix?: string; label: string };

export type Section = {
  id: SectionId;
  index: string;
  title: string;
  /** which side the copy sits on; the 3D body takes the other side */
  side?: "left" | "right";
  subtitle?: string;
  tags?: string[];
  blurb?: string[];
  stats?: Stat[];
  /** false hides the stats on phones (to make room for the 3D figure) */
  mobileStats?: boolean;
  cta?: { label: string; href: string };
  /** heading for the stack line (e.g. "Stack") */
  listTitle?: string;
  list?: string[];
  /** more titled stack-style lines under the first */
  extra?: { title: string; items: string[] }[];
};

export const sections: Section[] = [
  { id: "hero", index: "01", title: "Moid" },
  { id: "map", index: "02", title: "Everything I make, on one map." },
  {
    id: "roundtableci",
    index: "03",
    title: "RoundtableCI",
    side: "left",
    tags: ["Founder & CTO", "AI orchestration", "Sept 2025 – present"],
    blurb: [
      "A dynamic model-routing platform: it picks the best model per query",
      "instead of brute-forcing every request, with an independent judge model",
      "for unbiased evaluation. I own the distributed backend, the database",
      "design and the core LangChain routing logic. Part of my Y Combinator S26 application.",
    ],
    stats: [
      { value: 43, prefix: "~", suffix: "%", label: "lower inference cost and latency" },
      { value: 300, suffix: "+", label: "passing automated tests across two services" },
    ],
    cta: { label: "Visit roundtableci.com", href: "https://roundtableci.com/" },
    listTitle: "Stack",
    list: ["LangChain", "Python", "PostgreSQL", "Docker", "Railway", "Prometheus · Grafana"],
  },
  {
    id: "prephelp",
    index: "04",
    title: "PrepHelp",
    side: "right",
    tags: ["EdTech", "A CloveCI product", "Live"],
    blurb: [
      "Study smarter than the last batch. PrepHelp gives Osmania University",
      "students their PYQs, notes and exam prep in one place, plus Mesmer AI for",
      "answers grounded in the study library. Notes uploaded by seniors stay,",
      "exam patterns stay visible, and the batch remembers.",
    ],
    cta: { label: "Visit prephelp.in", href: "https://prephelp.in/" },
    listTitle: "Inside",
    list: ["Study material", "PYQs", "Labs", "Problems", "Communities", "Mesmer AI"],
  },
  {
    id: "contextiq",
    index: "05",
    title: "ContextIQ",
    side: "left",
    tags: ["Explainable retrieval", "Polyglot stack", "2025 –"],
    blurb: [
      "A full polyglot stack built from scratch: a Go backend, a Python embedding",
      "microservice, a Java PageIndex context-graph pipeline, and a React frontend",
      "with a galaxy-core graph. Live SSE reasoning traces stream into D3, and it is",
      "the measured testbed behind my ICCMM-26 paper.",
    ],
    stats: [
      { value: 2.6, decimals: 1, prefix: "~", suffix: "×", label: "faster than a production RAG baseline" },
      { value: 96.6, decimals: 1, suffix: "%", label: "success rate, vs 91.1% for the baseline" },
      { value: 72, suffix: "%", label: "mean reduction from embedding-based tree pruning" },
    ],
    cta: { label: "Open ContextIQ", href: "https://contextiq-three.vercel.app/" },
    listTitle: "Stack",
    list: ["Go", "Python", "Java · Spring Boot", "React · D3.js", "pgvector", "Turso / libSQL"],
  },
  {
    id: "athena",
    index: "06",
    title: "Athena",
    side: "right",
    tags: ["Cost routing for AI agents", "HackPrix", "2025 –"],
    blurb: [
      "A working agent-observability platform: Observe, Learn, Intercept, Route,",
      "built inside a hackathon and now carried forward as a production",
      "sub-product of RoundtableCI. Its model router was benchmarked and tuned",
      "over repeated runs at a fixed quality threshold.",
    ],
    stats: [
      { value: 80, suffix: "%", label: "lower inference cost in testing, quality held" },
      { value: 4, label: "stages: observe, learn, intercept, route" },
    ],
    cta: { label: "Open Athena", href: "https://athena-ci.vercel.app/" },
    listTitle: "Stack",
    list: ["Go (Fiber)", "Python (FastAPI)", "React", "Turso", "sentence-transformers"],
  },
  {
    id: "gradealpha",
    index: "07",
    title: "Grade Alpha",
    side: "left",
    tags: ["Automated handwriting grading", "OCR · RAG", "2026 –"],
    blurb: [
      "An end-to-end pipeline that grades handwritten answer sheets:",
      "OCR, hybrid RAG retrieval, then LLM-based rubric scoring. Its research track",
      "(RGABD) finds where each answer begins and ends by matching what a student",
      "wrote against the key, not by trusting the page layout.",
    ],
    cta: { label: "Open Grade Alpha", href: "https://grade-alpha-teal.vercel.app/" },
    listTitle: "Pipeline",
    list: ["OCR", "Hybrid RAG retrieval", "LLM rubric scoring"],
  },
  {
    id: "forklore",
    index: "08",
    title: "ForkLore",
    side: "right",
    tags: ["Creative-writing platform", "Public product", "2025 –"],
    blurb: [
      "A creative-writing platform built end to end as a public-facing product,",
      "where I set the technical direction and review the engineering decisions.",
      "Writers publish, readers fork a story into alternate versions, and credit",
      "stays with the original author.",
    ],
    cta: { label: "Visit forklore.world", href: "https://forklore.world/" },
    listTitle: "Stack",
    list: ["Next.js", "Node · Express", "Rust services", "FastAPI", "PostgreSQL · pgvector"],
  },
  {
    id: "research",
    index: "09",
    title: "Research",
    side: "left",
    tags: ["Publications", "Data & analytics", "ICCMM-26"],
    blurb: [
      "EILHAR, accepted at ICCMM-26 (primary author): an execution layer over",
      "hierarchical agentic retrieval, measured across a 22-document, 265-navigation",
      "corpus. MVD, published on Zenodo: a reversible vowel and consonant split that",
      "helps one narrow kind of compression and not LLM cost, a negative result I chose",
      "to publish. Plus RGABD and RGSBO for grading, under evaluation, and a live Kaggle",
      "fraud-detection competition (S6E11).",
    ],
    stats: [
      { value: 49.2, decimals: 1, suffix: "%", label: "pooled semantic-cache hit rate" },
      { value: 0.9471, decimals: 4, label: "out-of-fold AUC, 5-fold 3-model blend" },
      { value: 265, label: "navigations measured across 22 documents" },
    ],
    mobileStats: false,
    cta: { label: "Read MVD on Zenodo", href: "https://doi.org/10.5281/zenodo.23376960" },
    listTitle: "Papers",
    list: ["EILHAR · accepted", "MVD · published", "RGABD · under evaluation", "RGSBO · under evaluation"],
  },
  {
    id: "freelance",
    index: "10",
    title: "Client work",
    side: "right",
    tags: ["Freelance", "Custom software", "Hyderabad"],
    blurb: [
      "Custom software for businesses around Hyderabad, built for daily use: restaurant",
      "management and POS, food-delivery apps, ERP, and websites. It funds CloveCI and",
      "carries no product claims. Built so far: Deccan Elite, a Hyderabadi multi-cuisine",
      "restaurant, and Gulf Bites, an Arabian restaurant in Mehdipatnam and Saidabad.",
    ],
    cta: { label: "Open Deccan Elite", href: "https://der-seven.vercel.app/" },
    listTitle: "Services",
    list: ["Restaurant POS", "Delivery apps", "ERP & business software", "Websites & web apps"],
  },
  {
    id: "about",
    index: "11",
    title: "About",
    side: "left",
    subtitle: "Measure, then decide",
    blurb: [
      "Backend and data engineer in Hyderabad. B.E. Computer Science at Muffakham Jah",
      "College of Engineering & Technology, Osmania University (2023 – 2027, final year).",
      "I build retrieval and routing systems over PostgreSQL, pgvector, Redis and MongoDB,",
      "and every decision gets validated through measurement, not intuition.",
      "Find me on the stars.",
    ],
    stats: [{ value: 700, suffix: "+", label: "problems solved on LeetCode" }],
    mobileStats: false,
    listTitle: "Experience",
    list: [
      "Founder & CTO, RoundtableCI · Sept 2025 – present",
      "Running CloveCI · Sept 2025 – Oct 2026",
    ],
    extra: [{ title: "Tools", items: ["Go · Rust · Python", "Java · JavaScript · TypeScript", "LangChain · LangGraph · RAG · MCP"] }],
  },
  { id: "contact", index: "12", title: "Contact", subtitle: "Let's build something." },
  { id: "end", index: "13", title: "Still building." },
];

/** Hero copy and the five numbered callouts around the wordmark. */
export const hero = {
  wordmark: "Moid",
  roles: ["Engineer.", "Builder.", "Writer."],
  about: ["Building systems,", "exploring ideas,", "writing stories,", "in no particular", "order."],
  motto: ["Ideas are cheap.", "Execution is rare."],
};

export const mapCopy = {
  lead: ["Everything", "I make,", "on one map."],
  hint: ["Pick a star,", "or keep", "scrolling."],
  side: ["A", "constellation", "of things", "I build."],
};

export const callouts: { n: string; label: string; target: SectionId }[] = [
  { n: "01", label: "Work", target: "roundtableci" },
  { n: "02", label: "Research", target: "research" },
  { n: "03", label: "Writing", target: "forklore" },
  { n: "04", label: "About", target: "about" },
  { n: "05", label: "Contact", target: "contact" },
];

export type StarNode = {
  label: string;
  /** viewport fraction (0..1, origin top-left) on landscape screens */
  at: [number, number];
  /** jump to a section… */
  target?: SectionId;
  /** …or open a link */
  href?: string;
};

export type Figure = {
  nodes: StarNode[];
  /** unlabeled joints that make the figure read as a constellation */
  joints: [number, number][];
  /** pairs of indices: 0..nodes-1 labeled, then joints */
  edges: [number, number][];
};

/** 02: the map. Each star jumps to its section. */
export const mapFigure: Figure = {
  nodes: [
    { label: "Research", target: "research", at: [0.355, 0.27] },
    { label: "ForkLore", target: "forklore", at: [0.49, 0.29] },
    { label: "About", target: "about", at: [0.68, 0.37] },
    { label: "Athena", target: "athena", at: [0.255, 0.5] },
    { label: "ContextIQ", target: "contextiq", at: [0.69, 0.62] },
    { label: "RoundtableCI", target: "roundtableci", at: [0.47, 0.73] },
    { label: "Grade Alpha", target: "gradealpha", at: [0.6, 0.84] },
    { label: "PrepHelp", target: "prephelp", at: [0.33, 0.82] },
    { label: "Client work", target: "freelance", at: [0.85, 0.5] },
  ],
  joints: [
    [0.505, 0.5],
    [0.415, 0.395],
    [0.6, 0.47],
    [0.33, 0.6],
  ],
  edges: [[3, 0], [0, 10], [10, 9], [1, 9], [9, 11], [11, 2], [2, 4], [11, 4], [9, 5], [3, 12], [12, 5], [5, 6], [5, 7], [4, 8]],
};

/** 11: About. Social links only (copy sits on the left, so the figure is on the right). */
export const aboutFigure: Figure = {
  nodes: [
    { label: "LinkedIn", href: site.links.linkedin, at: [0.62, 0.28] },
    { label: "GitHub", href: site.links.github, at: [0.82, 0.18] },
    { label: "LeetCode", href: site.links.leetcode, at: [0.88, 0.45] },
    { label: "Kaggle", href: site.links.kaggle, at: [0.64, 0.56] },
    { label: "TensorTonic", href: site.links.tensortonic, at: [0.84, 0.74] },
    { label: "Email", href: `mailto:${site.links.email}`, at: [0.56, 0.78] },
  ],
  joints: [
    [0.75, 0.4],
    [0.72, 0.66],
  ],
  edges: [[0, 6], [1, 6], [6, 2], [6, 7], [7, 3], [7, 4], [7, 5], [2, 4]],
};

export const sectionIndex = (id: SectionId) => sections.findIndex((s) => s.id === id);

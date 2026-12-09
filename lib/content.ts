// All facts on the site come from Quan Do's CV (Resume/QuanDo_MS_v4.pdf).
// Do not add metrics, titles or co-authors that are not on the CV.

export const PERSON = {
  name: "Quan Do",
  role: "Computer Science & Engineering, Santa Clara University",
  status: "B.S. expected June 2027 · University Honors Program",
  email: "qldo@scu.edu",
  github: "https://github.com/dolamquan",
  linkedin: "https://www.linkedin.com/in/do-quan0310",
  cv: "/QuanDo_CV.pdf",
  interests:
    "Machine learning for computer systems (learned cache management, coherence-aware memory hierarchies); evaluation and reliability of large language models; responsible AI and data provenance.",
} as const;

export type BlockId =
  | "core0"
  | "core1"
  | "core2"
  | "l2"
  | "io"
  | "community"
  | "pubs";

export type Block = {
  id: BlockId;
  code: string;
  label: string;
  sub: string;
  caption: string;
  href: string;
};

// The diagram's blocks. Each caption is one real line from the CV.
export const BLOCKS: Record<BlockId, Block> = {
  core0: {
    id: "core0",
    code: "Core 0",
    label: "ML for Systems",
    sub: "RL cache replacement · MESI",
    caption:
      "Core 0, ML for systems: a MESI directory protocol built into ChampSim, then rl_mesi, a coherence-aware RL replacement policy. 653 tests, 14,348 assertions.",
    href: "#core0",
  },
  core1: {
    id: "core1",
    code: "Core 1",
    label: "LLM Evaluation",
    sub: "Source-annotation benchmark",
    caption:
      "Core 1, LLM evaluation: 4 frontier models on 50 human-annotated news stories; best models reached 94.3% statement recall and 95.6% precision.",
    href: "#core1",
  },
  core2: {
    id: "core2",
    code: "Core 2",
    label: "Responsible AI",
    sub: "Sourcing ethics · news reranking",
    caption:
      "Core 2, responsible AI: sourcing-ethics reranking and labeling for a live news aggregator, Kagi News' open-source Kite frontend.",
    href: "#core2",
  },
  pubs: {
    id: "pubs",
    code: "Write-back",
    label: "Manuscripts",
    sub: "2 in preparation",
    caption:
      "Write-back, manuscripts: two papers in preparation for 2027, on coherence-aware RL cache replacement and on benchmarking LLMs for journalistic source annotation.",
    href: "#manuscripts",
  },
  l2: {
    id: "l2",
    code: "Shared L2",
    label: "Education",
    sub: "SCU · Stanford · GPA 3.886",
    caption:
      "Shared L2, education: B.S. Computer Science & Engineering at Santa Clara University, GPA 3.886/4.00, Tau Beta Pi, University Honors Program; Stanford summer visitor, 2024.",
    href: "#education",
  },
  io: {
    id: "io",
    code: "I/O",
    label: "Industry & Projects",
    sub: "MindBrainAI · ARDC · Projects",
    caption:
      "I/O, industry and projects: led 5 engineers on an AI tutoring engine at MindBrainAI Nexus; audited AI-crawler opt-outs across 100+ websites at ARDC.",
    href: "#industry",
  },
  community: {
    id: "community",
    code: "Bus agent",
    label: "Teaching & Community",
    sub: "Tutor · Peer advisor",
    caption:
      "Bus agent, teaching and community: tutoring 30+ students a quarter and advising 50+ first-year engineering students.",
    href: "#community",
  },
};

export const DEFAULT_CAPTION =
  "A researcher drawn as a multicore chip. Three cores are three research threads; they share one habit: build the substrate, verify it, then measure.";

export const CAPTION_HINT_POINTER = "Hover or tab through a block to trace it.";
export const CAPTION_HINT_TOUCH = "Tap a block to open its section.";

export type Thread = {
  id: "core0" | "core1" | "core2";
  title: string;
  question: string;
  context: string;
  roles: { org: string; role: string; dates: string; advisor: string }[];
  built: { head: string; body: string }[];
  figure: "mesi" | "benchmark" | "pipeline";
};

export const THREADS: Thread[] = [
  {
    id: "core0",
    title: "Coherence-aware reinforcement learning cache replacement",
    question:
      "Does cache-coherence state (MESI state, sharer count) carry a usable learning signal for replacement in multicore private caches?",
    context:
      "Extends Souza & Freitas (IEEE Access 2024) inside the ChampSim cycle-level simulator, which models no coherence.",
    roles: [
      {
        org: "Santa Clara University, Computer Architecture",
        role: "Undergraduate Researcher",
        dates: "Sept 2026 – present",
        advisor: "Radhika Grover",
      },
    ],
    built: [
      {
        head: "Coherence substrate",
        body: "Implemented a MESI directory protocol in ChampSim (C++17): per-block MESI state and sharer bitmasks at the coherence point, topology auto-discovered from each core's L1I/L1D buses, in-flight invalidation of pending fills, and directory sharer counts piggybacked on fill grants.",
      },
      {
        head: "Verification",
        body: "Wrote a 24-case protocol validation suite that reproduced 3 ordering races: a stale dirty writeback reclaiming ownership from a newer writer, RFO hits granted without ownership, and stale directory state after a silent E→M write. Fixed with per-writeback ownership tokens and explicit RFO handling. 653 tests and 14,348 assertions pass; single-core output stays bit-identical to upstream.",
      },
      {
        head: "Policy design",
        body: "Reproduced the paper's policy as a baseline, then built rl_mesi: reward-driven weight updates (w ← w + α(r − w)) with feedback on keep decisions, a new I_prev state so invalidation misses are not punished as bad evictions, realistic (stale) sharer counts, a dynamic heavily-shared threshold, and DIP/DRRIP-style set dueling against BRRIP for streaming phases.",
      },
      {
        head: "Methodology",
        body: "A reproducible sweep pipeline (config generation, parallel runs, log parsing to CSV) comparing LRU, SRRIP, DRRIP, SHiP, Souza–Freitas and rl_mesi on 14 SPEC CPU2017 workloads and 4-core CloudSuite traces (Cassandra, Nutch, Streaming), across 1/2/4-core and private vs. shared address-space configurations. Metrics: hit rate, MPKI, and coherence traffic. Evaluation is ongoing.",
      },
    ],
    figure: "mesi",
  },
  {
    id: "core1",
    title: "Benchmarking LLMs for journalistic source annotation",
    question:
      "Can frontier LLMs extract every sourced statement in a news story and label each source's type, name, title and justification?",
    context:
      "LLMs for Journalism Sourcing, Santa Clara University. The task allows reasonable disagreement, so the evaluation itself had to be checked.",
    roles: [
      {
        org: "LLMs for Journalism Sourcing, Santa Clara University",
        role: "AI Research Intern, LLM Evaluation",
        dates: "Mar 2026 – June 2026",
        advisor: "Subramaniam Vincent",
      },
    ],
    built: [
      {
        head: "Benchmark",
        body: "Benchmarked 4 frontier LLMs (Claude Sonnet, GPT, Gemini, Qwen) on 50 human-annotated stories (1,049 ground-truth source rows) with repeated runs. Best models reached 94.3% statement recall and 95.6% precision with ≤1.8-point run-to-run standard deviation.",
      },
      {
        head: "Auditing the evaluator",
        body: "Found two scoring bugs in the Python evaluation harness: hash-seed nondeterminism from unordered set joins, and merged multi-source justifications. Per-source best-match scoring raised justification agreement from 48.3% to 53.1% without changing the model ranking.",
      },
      {
        head: "Iteration",
        body: "Iterated 10+ prompt versions and evaluation strategies (embedding-based semantic matching, fuzzy description matching, threshold sweeps); diagnosed provider-side truncation on one story as likely content moderation and documented its exclusion; co-wrote the annotation guidelines.",
      },
    ],
    figure: "benchmark",
  },
  {
    id: "core2",
    title: "Responsible AI: sourcing ethics and data provenance",
    question:
      "Can journalistic sourcing-ethics criteria (source type, named vs. anonymous sourcing, justification, diversity) drive normative reranking and labeling in a live news aggregator?",
    context:
      "Markkula Center for Applied Ethics, News Sourcing Ethics. The aggregator studied is Kite, Kagi News' open-source SvelteKit frontend.",
    roles: [
      {
        org: "Markkula Center for Applied Ethics, Santa Clara University",
        role: "Responsible AI Undergraduate Researcher",
        dates: "June 2026 – Oct 2026",
        advisor: "Subramaniam Vincent",
      },
    ],
    built: [
      {
        head: "Reverse-engineering Kite",
        body: "Showed that all 17 API routes of Kagi News' open-source SvelteKit frontend proxy an opaque backend and that articles carry no body text, then designed an external pre-scoring pipeline (crawl article HTML → LLM sourcing annotation → SQLite) and rerank hooks that preserve Kite's position-based citation mapping.",
      },
      {
        head: "Annotation at daily scale",
        body: "Built a Python annotation runner on OpenRouter with provider prompt caching (static system and instruction prefix cached, article text uncached), provider pinning, and per-call token and cost logging, to cut the cost of daily per-cluster annotation.",
      },
      {
        head: "Evaluating interventions",
        body: "Ran control/treatment comparisons of Kagi's native ordering against sourcing-score reranking, and audited the feed's publisher mix against a 528-outlet media-ownership typology (private, state-funded, public, etc.) to evaluate diversity interventions.",
      },
    ],
    figure: "pipeline",
  },
];

export type Manuscript = {
  authors: string[];
  title: string;
  note: string;
  // True when every listed author contributed equally (co-first authors).
  equalContribution?: boolean;
};

export const MANUSCRIPTS: Manuscript[] = [
  {
    authors: ["Andrew Vattuone", "Ryan Vattuone", "Quan Do", "Radhika Grover"],
    title:
      "Coherence-Aware Reinforcement Learning Cache Replacement for Multicore Private Caches",
    note: "Working title. In preparation, 2027.",
  },
  {
    authors: ["Subramaniam Vincent", "Takaaki Kobayashi", "Suha Zariya", "Aasshka Vasudev", "Quan Do"],
    title: "Benchmarking LLMs for Journalistic Source Annotation",
    note: "Working title. In preparation, for submission February 2027.",
    equalContribution: true,
  },
];

export const EDUCATION = {
  school: "Santa Clara University",
  degree: "B.S. in Computer Science and Engineering, University Honors Program",
  dates: "Expected June 2027",
  gpa: "3.886 / 4.00",
  honors: ["Tau Beta Pi Engineering Honor Society", "University Honors Program"],
  coursework: [
    {
      group: "AI/ML & theory",
      items: [
        "Machine Learning and Data Mining",
        "Artificial Intelligence",
        "Theory of Algorithms",
        "Linear Algebra",
        "Probability and Statistics",
        "Discrete Mathematics",
      ],
    },
    {
      group: "Systems & hardware",
      items: [
        "Computer Architecture",
        "Operating Systems",
        "Embedded Systems",
        "Digital Integrated Circuit Design",
        "Logic Design",
        "Programming Languages",
        "Software Engineering",
      ],
    },
  ],
  visiting: {
    school: "Stanford University",
    degree: "Undergraduate Summer Visitor (non-degree), courses taken for credit",
    dates: "Summer 2024",
    gpa: "3.85 / 4.00",
    coursework:
      "CS 109 Introduction to Probability for Computer Scientists; CS 161 Design and Analysis of Algorithms (10 units)",
  },
};

export type Entry = { org: string; role: string; dates: string; points: string[] };

export const INDUSTRY: Entry[] = [
  {
    org: "MindBrainAI Nexus",
    role: "AI Systems & Architecture Lead Intern",
    dates: "May 2026 – present",
    points: [
      "Led a team of 5 engineers building a domain-agnostic AI tutoring engine in TypeScript with a ports-and-adapters design; new subjects plug in as self-contained evaluator and knowledge modules with zero core-engine changes.",
      "Built hybrid RAG retrieval blending normalized keyword overlap with embedding cosine similarity (keyword-only fallback when no embedder is configured), plus a learner model that ranks weak skills and recommends the next skill to practice.",
      "Shipped a Node.js service with SQLite persistence, per-user auth scoping, rate limiting, SSE streaming and session postmortems, embedded in a bridge card-game app with an in-browser alpha-beta double-dummy solver. 122 automated tests.",
    ],
  },
  {
    org: "Alliance for Responsible Data Collection (ARDC)",
    role: "Data Research Intern, AI Training-Data Governance",
    dates: "June 2025 – Sept 2025",
    points: [
      "Audited robots.txt files and crawler policies across 100+ websites, parsing User-agent, Allow/Disallow and Crawl-delay directives to measure how publishers restrict AI-training crawlers (GPTBot, CCBot, Google-Extended) relative to general search crawlers.",
      "Built a structured dataset of crawler-access signals (robots.txt rules, terms-of-service scraping clauses, noai/meta-robots tags) to quantify gaps between machine-readable opt-outs and stated usage policies.",
      "Developed a technical compliance framework for responsible crawling and dataset construction: crawler identification, rate limiting, opt-out honoring, provenance and licensing metadata, and PII filtering before model training.",
      "Translated audit and survey findings into 5+ policy briefs and regulatory responses on public web-data use for AI; standardized technical documentation and data-governance guidance across initiatives.",
    ],
  },
];

export const PROJECTS: Entry[] = [
  {
    org: "Far from Help: Fire-Station Distance and US Wildfires",
    role: "Data-mining capstone (CSEN 281) · Python, XGBoost, Optuna, scikit-learn",
    dates: "Dec 2026",
    points: [
      "Asked whether distance to the nearest fire station makes a wildfire more likely to grow large, and where new stations would help most.",
      "Joined 2.66M US wildfires (FPA-FOD, 1992–2024) to 52,057 fire/EMS stations (HIFLD); trained a time-split XGBoost model (train 1992–2016, tested once on 488,613 fires from 2019–2024), Optuna-tuned for PR-AUC with isotonic calibration: test PR-AUC 0.198 (7.8× random), ROC-AUC 0.863. Station-distance features improved all 4 model families, with block-bootstrap confidence intervals.",
      "Clustered 2,016 under-served regions (12% of fires, 38% of acres burned) into 4 stable types with K-Means (k chosen by bootstrap stability), then built a greedy station-placement algorithm that avoids 2.1× more large fires per year than a covering-rule baseline (11.4 vs. 5.3 with 50 new stations).",
    ],
  },
  {
    org: "Agent Control Tower",
    role: "Personal project · Node.js, Python, Model Context Protocol (MCP), Git",
    dates: "Oct 2026",
    points: [
      "An orchestrator for mixed-vendor AI coding-agent teams (Claude, Codex): a lead plus workers, each in an isolated git worktree, coordinating through a stdio MCP bridge with per-member tokens and operator-only merges.",
      "Verified end to end with heterogeneous teams that merged and passed their test suites; a security review surfaced a token-exposure gap and scoped OS-level isolation as the fix.",
    ],
  },
];

export const COMMUNITY = [
  {
    role: "Tau Beta Pi Tutor",
    org: "Santa Clara University Chapter",
    dates: "April 2026 – present",
    figure: "Free tutoring",
    body: "Tutor engineering and computer science students in Calculus, Data Structures and Computer Architecture through the honor society's free tutoring program.",
  },
  {
    role: "Math Learning Center Tutor",
    org: "Santa Clara University",
    dates: "Sept 2024 – present",
    figure: "30+ students / quarter",
    body: "One-on-one and group sessions; work with faculty to tailor strategies for students in math courses.",
  },
  {
    role: "Engineering Peer Advisor",
    org: "Santa Clara University",
    dates: "July 2025 – present",
    figure: "50+ first-year students",
    body: "Advise first-year engineering students on course planning, major selection and the transition to university.",
  },
];

export const SKILLS = [
  { group: "Languages", items: "Python, C++17, C, TypeScript, JavaScript, SQL" },
  {
    group: "ML & AI",
    items:
      "PyTorch, reinforcement learning, RAG, embeddings (sentence-transformers), LLM APIs (Anthropic, OpenAI, OpenRouter), LLM evaluation, prompt engineering",
  },
  {
    group: "Architecture & systems",
    items:
      "ChampSim, cache replacement & coherence (MESI), SPEC CPU2017 / CloudSuite traces, Linux, WSL, CMake, Catch2",
  },
  {
    group: "Software & data",
    items: "Node.js, SvelteKit, React, FastAPI, SQLite, PostgreSQL, Docker, AWS (EC2), Git, pytest",
  },
];

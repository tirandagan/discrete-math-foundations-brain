/*
 * Q.E.D. Home & Proof Studio: the chalkboard workbench for the Discrete Math Foundations Brain.
 *
 * Plain CommonJS, no build step, no network. Progress lives in this plugin's
 * data.json (gitignored) and student artifacts live lazily under settings.workFolder
 * (default "my-work/"); course notes inside wiki/ are never modified.
 * The vault works fully without this plugin.
 */
"use strict";

const {
  Component,
  ItemView,
  MarkdownRenderer,
  Modal,
  Notice,
  Platform,
  Plugin,
  PluginSettingTab,
  Setting,
  TFile,
  setIcon,
} = require("obsidian");

const VIEW_TYPE = "qed-home";
const STUDIO_VIEW_TYPE = "qed-studio";
const CHAT_VIEW_TYPE = "qed-chat";
const READER_VIEW_TYPE = "qed-reader";
const NOTE_TYPE_LABELS = {
  lecture: "Lecture",
  concept: "Concept card",
  homework: "Homework",
  exam: "Exam prep",
  study: "Study hub",
  source: "Source",
  meta: "Guide",
};
const CHAT_MAX_MESSAGES = 200;
const CHAT_RENDER_THROTTLE_MS = 250;
/* How close to the end of the chat still counts as "at the bottom", so new text keeps following. */
const CHAT_STICK_PX = 48;
const CHAT_READ_TOOLS = "Read,Grep,Glob";
const CHAT_MAX_IMAGES = 4;
/* Pictures the Claude API accepts, with the extension each is saved under. */
const CHAT_IMAGE_TYPES = { "image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "image/webp": "webp" };
const CHAT_IMAGE_MAX_BYTES = 5 * 1024 * 1024;
const CHAT_IMAGE_MAX_EDGE = 1568;
const BRAIN_SKILL_FOLDER = "discrete-math-foundations-brain";
/* Notes the grader must read before marking: the course's own grading conventions. */
const GRADER_PRINCIPLE_NOTES = [
  "wiki/homework/Grader Insights.md",
  "wiki/study/Proof Techniques Toolkit.md",
  "wiki/study/Misconception Catalog.md",
];
/* Short self-check answers have no course split; this brain-authored 10-point checklist keeps quiz feedback consistent. */
const QUIZ_RUBRIC = {
  id: "self-check",
  name: "Self-check answer",
  provenance: "brain",
  maxPoints: 10,
  buckets: [
    {
      name: "Answer",
      points: 4,
      items: [{ id: "claim", label: "States the correct result or conclusion", points: 4 }],
    },
    {
      name: "Justification",
      points: 4,
      items: [
        { id: "definition", label: "Invokes the relevant definition or theorem explicitly", points: 2 },
        { id: "reasoning", label: "Gives the key step that makes the result follow", points: 2 },
      ],
    },
    {
      name: "Precision",
      points: 2,
      items: [{ id: "notation", label: "Notation and quantifiers are precise (no missing cases or wrong direction)", points: 2 }],
    },
  ],
};
const CHAT_SUGGESTIONS = [
  { label: "Explain the open note", text: "Explain the note I have open: the big idea, the formal definition, one worked example and the trap students fall into." },
  { label: "Quiz my weakest skill", text: "Quiz me on my weakest final-exam skill: one question at a time, wait for my answer, then grade it with the instructor's rubric." },
  { label: "Check my proof", text: "I will paste a proof. Check it the way the course grades: definitions invoked, arbitrary elements declared, quantifier order, both directions of every iff.\n\n" },
  { label: "Practice-final question", text: "Give me one question in the style of the official practice final, with its 20-point rubric split. Do not show the solution until I answer." },
];
const DAY_MS = 24 * 60 * 60 * 1000;
const EXAM_WINDOW_MS = 3 * 60 * 60 * 1000;
const QUIZ_COOLDOWN_MS = 5 * 60 * 1000;
const SPRINT_DEFAULT_SEC = 30 * 60;

/* 4-day compressed spaced review schedule: 20m -> 4h -> 18h -> 30h. */
const STAGE_DELAYS_MS = [
  20 * 60 * 1000,
  4 * 3600 * 1000,
  18 * 3600 * 1000,
  30 * 3600 * 1000,
];

const FALLBACK_MODULES = {
  1: "Formal logic",
  2: "Proof and number theory",
  3: "Sets and functions",
  4: "Induction",
  5: "Relations",
  6: "Graphs",
  7: "Counting and recurrences",
  8: "Automata and computability",
};

const CONTENT_AREAS = [
  { folder: "lectures", label: "Lectures", icon: "book-open" },
  { folder: "concepts", label: "Concept cards", icon: "lightbulb" },
  { folder: "homework", label: "Homework", icon: "pencil-line" },
  { folder: "exams", label: "Exams", icon: "graduation-cap" },
  { folder: "study", label: "Study hubs", icon: "map" },
  { folder: "infographics", label: "Infographics", icon: "image", images: true },
];

/* The final's scope, from CS 810-B L27 slide 2. Lecture numbers point at the notes that teach each skill. */
const FINAL_SKILLS = [
  { n: 1, name: "Prove graph properties", lectures: [13, 14, 15], section: "Skill 1: proving graph properties", tested: "practice final Q5" },
  { n: 2, name: "Isomorphic or not", lectures: [14, 15], section: "Skill 2: isomorphic or not", tested: "practice final Q4" },
  { n: 3, name: "BFS / DFS properties", lectures: [18], section: "Skill 3: BFS and DFS", tested: "not on the practice paper" },
  { n: 4, name: "MST by Prim or Kruskal", lectures: [16, 17], section: "Skill 4: minimum spanning trees", tested: "practice final Q2" },
  { n: 5, name: "Count objects", lectures: [19], section: "Skill 5: counting", tested: "not on the practice paper" },
  { n: 6, name: "Solve linear recurrences", lectures: [20, 21, 22], section: "Skill 6: linear recurrences", tested: "practice final Q3" },
  { n: 7, name: "Regular or not", lectures: [23, 24], section: "Skill 7: regular or not", tested: "practice final Q1" },
];

/* L27 slide 2: "NO COMPUTABILITY"; countability is not on the list either. */
const OFF_FINAL = new Set([25, 26]);
const OFF_FINAL_BANK = new Set([79, 80, 81, 82, 83]);
const OFF_FINAL_TRAPS = new Set(["M8.5", "M8.6", "M8.7"]);
const STUDY_TYPES = new Set(["lecture", "concept", "homework", "exam", "study"]);

const SKILL_BANK_MAP = {
  1: [45, 46, 47, 48, 52, 55, 56, 57],
  2: [49, 50, 51, 87],
  3: [54, 84, 85],
  4: [53, 86],
  5: [58, 59, 60, 61, 62, 63, 64, 65, 71],
  6: [66, 67, 68, 69, 70, 72],
  7: [73, 74, 75, 76, 77, 78],
};

const SKILL_TRAPS = {
  0: ["M1.1", "M2.1", "M2.4", "M2.7", "M4.1", "M4.2"],
  1: ["M1.1", "M2.4", "M6.2", "M6.3", "M6.4", "M6.5"],
  2: ["M1.1", "M2.4", "M3.2", "M3.3", "M6.1", "M6.3"],
  3: ["M2.7", "M6.3", "M6.5", "M6.6"],
  4: ["M6.7", "M6.8", "M2.4"],
  5: ["M7.1", "M7.2", "M7.3", "M7.4", "M7.5"],
  6: ["M7.6", "M7.7", "M7.8", "M7.9"],
  7: ["M1.4", "M1.5", "M8.1", "M8.2", "M8.3", "M8.4"],
};

const CHALK_SYMBOLS = ["∀", "∃", "∈", "∉", "⊆", "≅", "→", "↔", "⇒⇐", "∎", "≤", "≥", "≠", "∑", "deg(v)"];

/* Seven atomic rubrics (each 20 base points; scaled proportionally when targetMax !== 20). */
const RUBRICS = {
  "contradiction-graph": {
    id: "contradiction-graph",
    name: "Contradiction graph proof",
    provenance: "course",
    maxPoints: 20,
    requireFullFirstBucket: true,
    buckets: [
      {
        name: "Proof structure",
        points: 5,
        items: [
          { id: "negation", label: "Negated implication cleanly as A ∧ ¬B (not ¬A ∨ …)", points: 3 },
          { id: "contradiction", label: "Named the exact contradiction (⇒⇐) and closed the proof", points: 2 },
        ],
      },
      {
        name: "Proof idea",
        points: 10,
        items: [
          { id: "setup-objects", label: "Named every object (f, vertices, cycle/path, preimages/images)", points: 5 },
          { id: "key-transfer", label: "Mapped the structure in the right direction (f⁻¹ or f)", points: 5 },
        ],
      },
      {
        name: "Fully correct",
        points: 5,
        items: [
          { id: "onto", label: "Used onto (surjectivity) explicitly when taking preimages", points: 1 },
          { id: "one-to-one", label: "Used one-to-one (injectivity) explicitly for distinct vertices", points: 2 },
          { id: "edge-pres", label: "Used edge-preservation explicitly to justify every edge", points: 2 },
        ],
      },
    ],
  },
  "non-induction-proof": {
    id: "non-induction-proof",
    name: "Non-induction proof",
    provenance: "course",
    maxPoints: 20,
    requireFullFirstBucket: false,
    buckets: [
      {
        name: "Proof idea",
        points: 10,
        items: [
          { id: "method", label: "Valid method chosen (direct, cases, or contradiction; induction optional if direct covers all cases)", points: 5 },
          { id: "key-move", label: "Core mathematical move, invariant, bound, or witness is right", points: 5 },
        ],
      },
      {
        name: "Fully correct",
        points: 10,
        items: [
          { id: "definitions", label: "Unpacked definitions and named every variable/object", points: 2 },
          { id: "all-cases", label: "Addressed every case (including base/piecewise cases; no substructure-as-whole-graph leap)", points: 3 },
          { id: "relation", label: "Inequality/equality chain valid (strict vs. non-strict read accurately)", points: 3 },
          { id: "conclusion", label: "Explicit closing sentence tying back to the claim", points: 2 },
        ],
      },
    ],
  },
  induction: {
    id: "induction",
    name: "Induction proof",
    provenance: "course",
    maxPoints: 20,
    requireFullFirstBucket: true,
    buckets: [
      {
        name: "Proof structure",
        points: 5,
        items: [
          { id: "base", label: "Stated and verified every required base case", points: 2 },
          { id: "ih", label: "Stated induction hypothesis cleanly for k ≥ b (or strong IH up to k)", points: 2 },
          { id: "close", label: "Stated concluding line by (strong) induction", points: 1 },
        ],
      },
      {
        name: "Proof idea",
        points: 10,
        items: [
          { id: "expose-ih", label: "Reduced k+1 case to expose the hypothesis (shrink, do not grow)", points: 5 },
          { id: "use-ih", label: "Applied the induction hypothesis validly", points: 5 },
        ],
      },
      {
        name: "Fully correct",
        points: 5,
        items: [
          { id: "bound", label: "Used k ≥ b explicitly wherever the step requires it", points: 2 },
          { id: "details", label: "All algebraic/case details verified without gaps", points: 3 },
        ],
      },
    ],
  },
  "pumping-lemma": {
    id: "pumping-lemma",
    name: "Pumping lemma proof",
    provenance: "brain",
    maxPoints: 20,
    requireFullFirstBucket: true,
    buckets: [
      {
        name: "Quantifier skeleton",
        points: 6,
        items: [
          { id: "order", label: "Exact quantifier order: ∀p (arbitrary), ∃w, ∀xyz (|y|≥1, |xy|≤p), ∃i", points: 4 },
          { id: "negated-end", label: "Concluded xy^i z ∉ L (not ∈ L), so L is not regular", points: 2 },
        ],
      },
      {
        name: "String w & split",
        points: 7,
        items: [
          { id: "w-choice", label: "w depends on p, w ∈ L, |w| ≥ p, starting with ≥ p identical symbols near border", points: 4 },
          { id: "split", label: "Handled EVERY split using |xy| ≤ p and |y| ≥ 1 to pin down y", points: 3 },
        ],
      },
      {
        name: "Pump i & count",
        points: 7,
        items: [
          { id: "pump-dir", label: "Picked a breaking i (forced pump down i=0 or pump up i=2)", points: 3 },
          { id: "count-justify", label: "Counted overlapping substrings accurately and justified xy^i z ∉ L in a sentence", points: 4 },
        ],
      },
    ],
  },
  "dfa-regular": {
    id: "dfa-regular",
    name: "DFA / regular language proof",
    provenance: "brain",
    maxPoints: 20,
    requireFullFirstBucket: true,
    buckets: [
      {
        name: "States & setup",
        points: 6,
        items: [
          { id: "states", label: "Defined finite Q with state meanings, start state q0, and accept set Q_acc", points: 6 },
        ],
      },
      {
        name: "Complete transitions",
        points: 7,
        items: [
          { id: "delta", label: "Every (state, symbol) pair has a defined transition (complete δ)", points: 7 },
        ],
      },
      {
        name: "Justification",
        points: 7,
        items: [
          { id: "inclusions", label: "Justified both L ⊆ L(M) and L(M) ⊆ L (or proved characterization)", points: 7 },
        ],
      },
    ],
  },
  recurrence: {
    id: "recurrence",
    name: "Linear recurrence general form",
    provenance: "course",
    maxPoints: 20,
    requireFullFirstBucket: true,
    buckets: [
      {
        name: "Characteristic equation",
        points: 5,
        items: [
          { id: "signs", label: "Dropped F(n) and moved terms to one side with correct signs", points: 2 },
          { id: "roots", label: "Factored characteristic polynomial and listed all roots with multiplicities", points: 3 },
        ],
      },
      {
        name: "Homogeneous solution",
        points: 10,
        items: [
          { id: "homog-terms", label: "Wrote homogeneous general form keeping exact root signs (e.g. (-1)^n)", points: 5 },
          { id: "repeated", label: "Handled repeated roots with n^j multipliers", points: 5 },
        ],
      },
      {
        name: "Nonhomogeneous form",
        points: 5,
        items: [
          { id: "poly-base", label: "Copied s^n verbatim and wrote a full arbitrary same-degree polynomial (no dropped terms)", points: 2 },
          { id: "shift", label: "Multiplied by n^m when s is a root of multiplicity m (including s = 1)", points: 3 },
        ],
      },
    ],
  },
  "algo-counting": {
    id: "algo-counting",
    name: "Algorithm / counting justification",
    provenance: "brain",
    maxPoints: 20,
    requireFullFirstBucket: false,
    buckets: [
      {
        name: "Method & order",
        points: 10,
        items: [
          { id: "rule-order", label: "Correct algorithm or counting rule with full acceptance / traversal / derivation steps", points: 10 },
        ],
      },
      {
        name: "Edge cases & checks",
        points: 5,
        items: [
          { id: "checks", label: "Checked cycles (Kruskal) / any tree vertex (Prim) / ties / overcounting or lcm overlaps", points: 5 },
        ],
      },
      {
        name: "Totals & justification",
        points: 5,
        items: [
          { id: "totals", label: "Stopped at n-1 edges with exact weight, or stated exact simplified count with justification", points: 5 },
        ],
      },
    ],
  },
};

const SCAFFOLD_TEMPLATES = {
  "pumping-lemma": [
    { id: "forall-p", label: "1. Universal p (use 'arbitrary')", placeholder: "Let p >= 1 be an arbitrary integer." },
    { id: "choose-w", label: "2. Choose w ∈ L with |w| ≥ p (≥ p identical symbols up front)", placeholder: "Choose w = ... Verify w ∈ L (count overlapping substrings carefully) and |w| ≥ p." },
    { id: "forall-xyz", label: "3. Arbitrary split w = xyz (|y| ≥ 1, |xy| ≤ p)", placeholder: "Let w = xyz be any split with |y| ≥ 1 and |xy| ≤ p. Since the first p symbols are ..., y = ..." },
    { id: "exists-i", label: "4. Choose i & justify xy^i z ∉ L (forced pump down or up)", placeholder: "Choose i = ... Count occurrences in xy^i z to show xy^i z ∉ L. Hence L is not regular. ∎" },
  ],
  "contradiction-graph": [
    { id: "negation", label: "1. Negate implication cleanly (A ∧ ¬B)", placeholder: "Suppose, for contradiction, that [hypotheses A] hold, but [¬B]." },
    { id: "named-objects", label: "2. Name every object (f, vertices, cycle/path, preimages)", placeholder: "Let f: V(G) → V(H) be an isomorphism, let C = c1,...,ck,c1 be ..., let b_i = f⁻¹(c_i)." },
    { id: "transfer", label: "3. Apply onto, one-to-one, and edge-preservation explicitly", placeholder: "Because f is onto ... Because f is one-to-one, the b_i are distinct ... Because f preserves edges ..." },
    { id: "contradiction", label: "4. Name the exact contradiction (⇒⇐) & conclude", placeholder: "This yields ... contradicting [hypothesis]. ⇒⇐ Therefore [claim]. ∎" },
  ],
  "non-induction-proof": [
    { id: "method-setup", label: "1. Proof setup & definitions (induction optional if direct covers every case)", placeholder: "State direct / cases / contradiction setup and unpack definitions cleanly." },
    { id: "cases-move", label: "2. Key move & every case (check base/piecewise cases & strict vs. non-strict chains)", placeholder: "Handle each case or build the inequality chain (do not assume a substructure is the whole graph)." },
    { id: "conclusion", label: "3. Concluding line", placeholder: "Read off the strongest relation across the chain / name contradiction and conclude. ∎" },
  ],
  induction: [
    { id: "base-case", label: "1. Base case(s)", placeholder: "Verify P(b) (and any extra base cases needed for strong induction)." },
    { id: "ih", label: "2. Induction hypothesis (include k ≥ b)", placeholder: "Suppose P(k) (or P(j) for b ≤ j ≤ k) holds for an arbitrary integer k ≥ b." },
    { id: "step", label: "3. Induction step (expose IH, apply IH, use k ≥ b)", placeholder: "Rewrite the k+1 case to expose IH, apply IH, and justify every step." },
    { id: "close", label: "4. Closing line", placeholder: "Therefore, by (strong) mathematical induction, P(n) holds for all n ≥ b. ∎" },
  ],
  "dfa-regular": [
    { id: "states", label: "1. States Q (with meanings), start state q0, accept set Q_acc", placeholder: "List every state and what memory it encodes; specify q0 and Q_acc." },
    { id: "transitions", label: "2. Complete transition function δ (every state × every symbol)", placeholder: "Give δ(q, a) for every state q and every symbol a ∈ Σ." },
    { id: "inclusions", label: "3. Two-inclusion justification (L ⊆ L(M) and L(M) ⊆ L)", placeholder: "Explain why every string in L ends in Q_acc and every string outside L does not. ∎" },
  ],
  recurrence: [
    { id: "char-eq", label: "1. Characteristic equation (drop F(n), flip signs) & roots", placeholder: "Move terms to one side, factor characteristic polynomial = 0, list roots & multiplicities." },
    { id: "homog", label: "2. Homogeneous general form h_n (preserve root signs & repeated roots)", placeholder: "Write h_n = ... (watch negative roots like (-1)^n and (d1 + d2 n)r^n)." },
    { id: "nonhomog", label: "3. Nonhomogeneous form (full same-degree poly × s^n × n^m)", placeholder: "Copy s^n verbatim (s=1 if none), keep every degree term (e0 + e1 n + ...), multiply by n^m if s is a root, combine a_n." },
  ],
  "algo-counting": [
    { id: "rule-setup", label: "1. Algorithm or counting model", placeholder: "Kruskal vs. Prim (start vertex) OR order/repetition/complement/inclusion-exclusion setup." },
    { id: "steps-checks", label: "2. Ordered steps & trap checks", placeholder: "Kruskal: check every edge for a cycle. Prim: lightest edge touching ANY vertex in current tree. Counting: check overcounts / lcm." },
    { id: "total", label: "3. Final total & justification", placeholder: "Confirm n-1 edges & total weight, or state exact count and why it is justified." },
  ],
};

const SETTINGS_VERSION = 4;

const DEFAULT_CHAT_SETTINGS = {
  command: "claude",
  model: "",
  brainRoot: "",
  includeOpenNote: true,
  linkTarget: "card",
  gradeModel: "sonnet",
  gradeDepth: "fast",
};
const GRADE_TIMEOUT_MS = 3 * 60 * 1000;
const GRADE_FAST_TIMEOUT_MS = 2 * 60 * 1000;
const GRADE_MAX_TURNS = 16;
/* Every claude -p the plugin starts is a fresh session: without these, the student's whole Claude Code
   setup (MCP servers, plugins, skills) loads into the system prompt on every turn. Measured: 771 tools
   and about 140K tokens per turn before; a few K after. OAuth is kept (no --bare). */
const SESSION_TRIM_ARGS = ["--strict-mcp-config", "--disable-slash-commands", "--setting-sources", ""];
/* Condensed from Grader Insights, the Proof Techniques Toolkit and the review-session slips, so fast
   grading needs no file reads. Thorough grading reads the notes themselves. */
const GRADING_CONVENTIONS = [
  "Course grading conventions (from the instructor's sample solutions, the practice midterm and the final review session):",
  "- Proof questions split into proof idea (the right technique and its key move) and fully correct (the boilerplate most students skip); induction adds proof structure (a labelled base case at the right start, an IH of the form 'suppose P(k) for some k >= b', a step aimed at P(k+1), a closing 'by induction'). 'Answers without supporting work may not be awarded credit.'",
  "- Fully correct means: arbitrary elements declared ('Let x be arbitrary'); each definition invoked by name ('by the definition of even'); witnesses named and shown to be integers ('there exists an integer k, namely ...'); integer closure stated; both directions of an iff; one-to-one proved in the right direction; the IH actually used; enough base cases for strong induction; no division by a possibly-zero quantity; negations that flip both connective and quantifier; a conclusion that restates the claim.",
  "- Formal logic: numbered inference lines with justifications; existential instantiation first, with fresh constants; end on the goal formula exactly; each negation pushed to a single predicate; truth tables show every row.",
  "- Graphs and algorithms: name every object (f, the cycle, the preimages); say which property of the definition each step uses (onto for preimages, one-to-one for distinctness, edge preservation for edges); the negation of 'if A then B' is 'A and not B'; a chain of >=, =, > gives a strict > overall; a clique may be a small part of the graph.",
  "- Pumping lemma: for every p, there exists w in L with |w| >= p, for every split with |y| >= 1 and |xy| <= p, there exists i with xy^i z NOT in L; count overlapping substrings (a run of m symbols holds m - 1 pairs); state 'not in L' explicitly before concluding.",
  "- Kruskal and Prim: Kruskal takes edges by weight and rejects any that close a cycle; Prim takes the lightest edge leaving the whole current tree; ties may be broken either way and can give different trees.",
  "- Recurrences: the characteristic equation keeps its signs; the general form has one term per root (n^m factors for repeated roots); the particular term copies s^n exactly and uses an arbitrary polynomial of the same degree; what the constants are called does not matter.",
  "- Citing a class result by name is accepted; typographical slips are tolerated when the logic is complete; an algebra slip that breaks the chain is an error.",
  "- Short answers: a value given under an equivalent name or notation (min(deg) for delta, |v| for |V|) counts as correct for the answer item; the slip is charged under precision, not twice.",
].join("\n");

const DEFAULT_DATA = {
  settingsVersion: 4,
  settings: {
    examAt: "2026-12-15T16:15",
    examLabel: "Final exam",
    examNote: "Burchard 430 · one double-sided notes page · justify all answers",
    practiceMinutes: 150,
    openOnStartup: true,
    homeMode: "final",
    workFolder: "my-work",
    writeMarkdownLogs: true,
    chat: Object.assign({}, DEFAULT_CHAT_SETTINGS),
  },
  chat: { sessionId: null, startedAt: null, messages: [] },
  drillWork: {},
  lectures: {},
  activity: {},
  last: null,
  timer: null,
  quizAnswered: 0,
  attempts: {},
  attemptLog: [],
  skills: {},
  reviews: {},
  papers: [],
  notesPatches: [],
  activeSitting: null,
};

/* ---------- small helpers ---------- */

function pad2(n) {
  return String(n).padStart(2, "0");
}

function dayKey(date) {
  const d = date || new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function addDays(date, deltaDays) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() + deltaDays);
  return d;
}

function fileStamp(date) {
  const d = date || new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}-${pad2(d.getHours())}${pad2(d.getMinutes())}`;
}

function localIso(date) {
  const d = date || new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

function safeSlug(id) {
  return String(id || "item").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "item";
}

function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickWeighted(items, weightOf) {
  const total = items.reduce((sum, item) => sum + weightOf(item), 0);
  if (total <= 0) return items[Math.floor(Math.random() * items.length)];
  let r = Math.random() * total;
  for (const item of items) {
    r -= weightOf(item);
    if (r <= 0) return item;
  }
  return items[items.length - 1];
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const clock = `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
  return days > 0 ? `${days}d ${clock}` : clock;
}

function formatMmSs(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
}

function prettyImageName(name) {
  return String(name || "")
    .replace(/\.svg$/i, "")
    .replace(/-anim$/i, "")
    .replace(/^(L\d{2}|HW\d|PM|PF|exam|study)-/i, "")
    .replace(/-/g, " ");
}

function hasClass(el, cls) {
  if (!el) return false;
  if (el.classList && typeof el.classList.contains === "function") return el.classList.contains(cls);
  if (el.classes && typeof el.classes.has === "function") return el.classes.has(cls);
  return false;
}

function bindInternalLinks(container, onOpen) {
  if (!container || typeof container.querySelectorAll !== "function") return;
  container.querySelectorAll("a.internal-link").forEach((a) => {
    a.addEventListener("click", (evt) => {
      if (evt && evt.preventDefault) evt.preventDefault();
      onOpen(a.getAttribute("data-href") || a.textContent || "", !!(evt && (evt.metaKey || evt.ctrlKey)));
    });
  });
}

async function renderMarkdown(app, markdown, el, sourcePath, component) {
  if (MarkdownRenderer.render) {
    await MarkdownRenderer.render(app, markdown, el, sourcePath, component);
  } else if (MarkdownRenderer.renderMarkdown) {
    await MarkdownRenderer.renderMarkdown(markdown, el, sourcePath, component);
  }
}

/** Obsidian renders only $…$ and $$…$$; models often answer with \( \) and \[ \]. */
function normalizeMath(text) {
  const md = String(text || "")
    .replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner) => `$$${inner}$$`)
    .replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner) => `$${inner}$`);
  return protectTablePipes(md);
}

/**
 * Obsidian's table parser splits a row on every `|`, even inside math, so `| $|w| \ge p$ |`
 * becomes three cells and the math never closes. On table rows, a bare pipe inside $…$ or $$…$$
 * becomes \vert, which renders as the same bar. Escaped pipes (\|, the LaTeX double bar) and
 * lines with no pipe outside math are left alone.
 */
function protectTablePipes(text) {
  return String(text || "")
    .split("\n")
    .map((line) => {
      if (!line.includes("|") || !line.includes("$")) return line;
      const spans = [];
      const rest = line.replace(/\$\$[^$\n]+?\$\$|\$(?=\S)[^$\n]*?(?<=\S)\$/g, (m) => {
        spans.push(m);
        return "\u0000";
      });
      if (!spans.length || !rest.includes("|")) return line;
      let i = 0;
      return rest.replace(/\u0000/g, () =>
        spans[i++].replace(/(\\*)\|([A-Za-z]?)/g, (m, slashes, next) =>
          slashes.length % 2 ? m : `${slashes}\\vert${next ? ` ${next}` : ""}`
        )
      );
    })
    .join("\n");
}

/** The SVG sources inside ```svg fences, in document order (only complete fences count, so streaming never mounts half a drawing). */
function svgFenceBlocks(markdown) {
  const out = [];
  for (const m of String(markdown || "").matchAll(/```svg[^\n]*\n([\s\S]*?)```/g)) out.push(m[1]);
  return out;
}

/**
 * Give a drawing back its <svg> root when the model mis-tokenised it. Seen in the chat:
 * `<parameter name="svg" xmlns="http://www.w3.org/2000/svg" viewBox=…>` in place of `<svg …>`, the
 * rest of the markup intact, so the fence fell back to a block of XML. Any other root tag that carries
 * the SVG namespace is renamed the same way. A well-formed drawing passes through untouched.
 */
function repairSvgRoot(src) {
  let s = String(src || "");
  if (s.includes("<svg")) return s;
  const slip = /<parameter\s+name\s*=\s*["']svg["']/i.exec(s);
  if (slip) {
    s = `${s.slice(0, slip.index)}<svg${s.slice(slip.index + slip[0].length)}`;
    if (!s.includes("</svg>")) s = s.replace(/<\/parameter\s*>(?![\s\S]*<\/parameter\s*>)/i, "</svg>");
    return s;
  }
  const ns = /<([A-Za-z][\w.:-]*)(\s[^<>]*?\bxmlns\s*=\s*["']http:\/\/www\.w3\.org\/2000\/svg["'][^<>]*)>/.exec(s);
  if (ns && ns[1].toLowerCase() !== "svg") {
    const tag = ns[1];
    s = `${s.slice(0, ns.index)}<svg${ns[2]}>${s.slice(ns.index + ns[0].length)}`;
    const close = s.lastIndexOf(`</${tag}>`);
    if (close >= 0 && !s.includes("</svg>")) s = `${s.slice(0, close)}</svg>${s.slice(close + tag.length + 3)}`;
  }
  return s;
}

/** Keep shapes and text; drop anything that can run code or reach outside the vault. Empty string when there is no <svg>. */
function sanitizeSvgMarkup(src) {
  let s = repairSvgRoot(src);
  const start = s.indexOf("<svg");
  const end = s.lastIndexOf("</svg>");
  if (start < 0 || end < 0 || end < start) return "";
  s = s
    .slice(start, end + 6)
    .replace(/<(script|foreignObject|iframe|object|embed|video|audio|animate|set)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|foreignObject|iframe|object|embed|video|audio|image|use)\b[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|xlink:href)\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*'|(?!["']?#)[^\s>]+)/gi, "")
    .replace(/@import|url\s*\(/gi, "");
  if (!/\sxmlns\s*=/.test(s.slice(0, 300))) s = s.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  return s;
}

/** For saved notes: turn ```svg fences into inline SVG, which Obsidian renders in reading view. */
function inlineSvgFences(markdown) {
  return String(markdown || "").replace(/```svg[^\n]*\n([\s\S]*?)```/g, (whole, body) => {
    const clean = sanitizeSvgMarkup(body);
    return clean ? `<div class="qed-figure">${clean}</div>` : whole;
  });
}

/**
 * Replace the i-th rendered ```svg code block with the i-th drawing. Falls back to appending
 * the figures when the renderer produced no code blocks (as in tests).
 */
function mountSvgFigures(container, markdown) {
  const sources = svgFenceBlocks(markdown);
  if (!sources.length || !container || typeof container.createDiv !== "function") return 0;
  const codes = typeof container.querySelectorAll === "function" ? Array.from(container.querySelectorAll("code")) : [];
  const pres = codes
    .filter((c) => {
      const p = c.parentElement;
      const tag = p ? String(p.tagName || p.tag || "").toLowerCase() : "";
      return tag === "pre" && hasClass(c, "language-svg");
    })
    .map((c) => c.parentElement);
  let mounted = 0;
  sources.forEach((src, i) => {
    const clean = sanitizeSvgMarkup(src);
    if (!clean) return;
    const fig = container.createDiv({ cls: "qed-chat-figure" });
    let ok = false;
    if (typeof DOMParser !== "undefined" && typeof document !== "undefined" && typeof document.importNode === "function") {
      try {
        const doc = new DOMParser().parseFromString(clean, "image/svg+xml");
        if (!doc.querySelector("parsererror") && doc.documentElement && doc.documentElement.nodeName.toLowerCase() === "svg") {
          const node = document.importNode(doc.documentElement, true);
          node.setAttribute("role", "img");
          fig.appendChild(node);
          ok = true;
        }
      } catch (_err) {
        ok = false;
      }
    } else {
      fig.innerHTML = clean;
      ok = true;
    }
    if (!ok) {
      if (typeof fig.remove === "function") fig.remove();
      return;
    }
    const pre = pres[i];
    if (pre && typeof pre.replaceWith === "function") pre.replaceWith(fig);
    mounted++;
  });
  return mounted;
}

/**
 * Where an unclosed ```svg fence starts, or -1 when every fence is closed. While an answer streams,
 * the drawing arrives as raw XML inside an open fence; rendering that tail as a growing code block
 * is what made the bubble flicker, so the chat shows a placeholder from this index onward instead.
 */
function openSvgFenceStart(markdown) {
  const text = String(markdown || "");
  let pos = 0;
  let open = -1;
  let isSvg = false;
  for (const line of text.split("\n")) {
    const m = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (m) {
      const info = m[2].trim();
      if (open < 0) {
        open = pos;
        isSvg = /^svg\b/i.test(info);
      } else if (!info) {
        open = -1;
        isSvg = false;
      }
    }
    pos += line.length + 1;
  }
  return open >= 0 && isSvg ? open : -1;
}

/**
 * A small graph sketch the CSS draws stroke by stroke while a figure is still streaming. The path is
 * one Euler trail with no mid-path move (Chrome restarts the dash pattern at every subpath, which
 * would draw two strokes at once); the circles are listed in the order the pencil reaches them.
 */
const DRAWING_SKETCH = [
  ["path", { class: "qed-sketch-line", d: "M44 12 L14 52 L74 52 L106 30 L44 12 L74 52" }],
  ["circle", { class: "qed-sketch-dot", cx: "44", cy: "12", r: "4" }],
  ["circle", { class: "qed-sketch-dot", cx: "14", cy: "52", r: "4" }],
  ["circle", { class: "qed-sketch-dot", cx: "74", cy: "52", r: "4" }],
  ["circle", { class: "qed-sketch-dot", cx: "106", cy: "30", r: "4" }],
];

/**
 * The paper card that stands in for a drawing until its ```svg fence closes: an animated sketch and
 * a "Drawing the figure…" line while the answer is live, a quiet "cut off" note on a stopped answer.
 * It is not a .qed-chat-figure, so the lightbox never binds to it.
 */
function appendDrawingPlaceholder(container, live) {
  if (!container || typeof container.createDiv !== "function") return null;
  const card = container.createDiv({
    cls: `qed-chat-drawing ${live ? "is-live" : "is-cut"}`,
    attr: { role: "status", "aria-live": "polite" },
  });
  const stage = card.createDiv({ cls: "qed-chat-drawing-sketch" });
  const svgAttr = { viewBox: "0 0 120 64", "aria-hidden": "true", focusable: "false" };
  if (typeof stage.createSvg === "function") {
    const svg = stage.createSvg("svg", { attr: svgAttr });
    for (const [tag, attr] of DRAWING_SKETCH) svg.createSvg(tag, { attr });
  } else {
    const attrs = (o) => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(" ");
    stage.innerHTML = `<svg ${attrs(svgAttr)}>${DRAWING_SKETCH.map(([tag, attr]) => `<${tag} ${attrs(attr)}/>`).join("")}</svg>`;
  }
  const label = card.createDiv({ cls: "qed-chat-drawing-label" });
  const icon = label.createSpan({ cls: "qed-chat-drawing-icon", attr: { "aria-hidden": "true" } });
  setIcon(icon, live ? "pencil" : "pencil-off");
  label.createSpan({ cls: "qed-chat-drawing-text", text: live ? "Drawing the figure…" : "This drawing was cut off before it finished." });
  return card;
}

/**
 * Where a math span that is still open starts at the tail of a streaming answer, or -1. Covers $…$,
 * $$…$$, \(…\) and \[…\]; skips code fences, inline code and escaped dollars. Rendering the open
 * span would show raw TeX that flips to typeset math a tick later, so the chat holds it back until
 * it closes. A span that has run on too long to be math (a stray dollar sign) is not held back, and
 * inline math never crosses a blank line.
 */
function openMathStart(markdown) {
  const text = String(markdown || "");
  let inFence = false;
  let open = -1;
  let kind = "";
  let pos = 0;
  for (const line of text.split("\n")) {
    if (open < 0 && /^ {0,3}(`{3,}|~{3,})/.test(line)) {
      inFence = !inFence;
    } else if (!inFence) {
      let inCode = false;
      for (let j = 0; j < line.length; j++) {
        const ch = line[j];
        const next = line[j + 1];
        if (ch === "\\") {
          if (open < 0 && !inCode && (next === "(" || next === "[")) {
            open = pos + j;
            kind = next === "(" ? "\\(" : "\\[";
          } else if (open >= 0 && ((kind === "\\(" && next === ")") || (kind === "\\[" && next === "]"))) {
            open = -1;
            kind = "";
          }
          j++;
          continue;
        }
        if (ch === "`" && open < 0) {
          inCode = !inCode;
          continue;
        }
        if (inCode || ch !== "$") continue;
        if (open < 0) {
          if (next === "$") {
            open = pos + j;
            kind = "$$";
            j++;
          } else if (next === undefined ? pos + j === text.length - 1 : !/\s/.test(next)) {
            open = pos + j;
            kind = "$";
          }
        } else if (kind === "$$" && next === "$") {
          open = -1;
          kind = "";
          j++;
        } else if (kind === "$" && j > 0 && !/\s/.test(line[j - 1])) {
          open = -1;
          kind = "";
        }
      }
    }
    pos += line.length + 1;
  }
  if (open < 0) return -1;
  const span = text.slice(open);
  const inline = kind === "$" || kind === "\\(";
  if (span.length > (inline ? 300 : 4000)) return -1;
  if (inline && /\n[ \t]*\n/.test(span)) return -1;
  return open;
}

/**
 * While streaming, a table row that has not reached its closing pipe is held back, so columns do not
 * jump as its cells land; a header line whose delimiter row has not arrived is held too, so it never
 * shows as plain text before it becomes a table.
 */
function holdOpenTableRow(markdown) {
  let s = String(markdown || "").replace(/\s+$/, "");
  for (let i = 0; i < 2; i++) {
    const nl = s.lastIndexOf("\n");
    const last = s.slice(nl + 1);
    if (!/^\s*\|/.test(last)) break;
    const prev = nl < 0 ? "" : s.slice(s.lastIndexOf("\n", nl - 1) + 1, nl);
    const complete = /\|\s*$/.test(last);
    const loneHeader = !/^\s*\|/.test(prev);
    if (complete && !loneHeader) break;
    s = s.slice(0, Math.max(nl, 0)).replace(/\s+$/, "");
  }
  return s;
}

/** After a cut: drop trailing whitespace and a last line that is only markup (a bullet, a table pipe, a heading hash), so no half row or empty bullet shows. */
function trimDanglingTail(markdown) {
  const s = String(markdown || "").replace(/\s+$/, "");
  const nl = s.lastIndexOf("\n");
  const last = s.slice(nl + 1);
  return /^[\s>*+\-|#:.\d]*$/.test(last) ? s.slice(0, Math.max(nl, 0)).replace(/\s+$/, "") : s;
}

/** SKILL.md asks the terminal tutor to print an ASCII banner once; the chat panel never shows it. */
function stripBanner(text) {
  return String(text || "")
    .replace(/```[^\n]*\n\s*\.-{20,}\.\n[\s\S]*?```\s*/g, "")
    .trim();
}

function bankQuestionSkill(num) {
  const n = Number(num);
  for (const [skillStr, nums] of Object.entries(SKILL_BANK_MAP)) {
    if (nums.includes(n)) return Number(skillStr);
  }
  return 0;
}

function inferBankRubric(num, typeStr, title, prompt, pointsText, skill) {
  const typeLow = (typeStr || "").toLowerCase();
  const titlePrompt = `${title || ""} ${prompt || ""}`;
  const ptsLow = (pointsText || "").toLowerCase();
  if (typeLow.includes("induction")) return "induction";
  if (skill === 6) return "recurrence";
  if (skill === 7) {
    if (/(?:\bDFA\b|\bregular\b)/i.test(titlePrompt) && !/not\s+regular/i.test(titlePrompt) && !/pumping/i.test(titlePrompt)) {
      return "dfa-regular";
    }
    return "pumping-lemma";
  }
  if (skill === 4 || skill === 5 || (skill === 3 && /BFS and DFS orders/i.test(title || ""))) {
    return "algo-counting";
  }
  if (num === 84 || (ptsLow.includes("structure") && (skill === 1 || skill === 2 || skill === 3))) {
    return "contradiction-graph";
  }
  if (/contradiction/i.test(titlePrompt)) return "contradiction-graph";
  return "non-induction-proof";
}

function computeRubricScore(rubricId, checkedIds, targetMax) {
  const rubric = RUBRICS[rubricId] || RUBRICS["non-induction-proof"];
  const checked = checkedIds instanceof Set ? checkedIds : new Set(Array.isArray(checkedIds) ? checkedIds : []);
  let rawMax = 0;
  let rawEarned = 0;
  const buckets = rubric.buckets.map((bucket) => {
    let bMax = 0;
    let bEarned = 0;
    const items = bucket.items.map((item) => {
      bMax += item.points;
      const on = checked.has(item.id);
      if (on) bEarned += item.points;
      return { id: item.id, label: item.label, points: item.points, checked: on };
    });
    rawMax += bMax;
    rawEarned += bEarned;
    return { name: bucket.name, earned: bEarned, max: bMax, items };
  });
  const maxScore = Number(targetMax) > 0 ? Number(targetMax) : rawMax;
  const score = maxScore === rawMax ? rawEarned : Math.round((rawEarned / Math.max(1, rawMax)) * maxScore);
  const b0 = buckets[0] || { earned: 0, max: 0 };
  const structureFull = rubric.requireFullFirstBucket
    ? b0.max > 0 && b0.earned === b0.max
    : b0.max > 0
      ? b0.earned >= b0.max * 0.5
      : true;
  return {
    rubricId: rubric.id,
    provenance: rubric.provenance,
    score,
    maxScore,
    rawScore: rawEarned,
    rawMax,
    structureFull,
    buckets,
  };
}

function receiptLines(receipt) {
  if (!receipt) return [];
  if (Array.isArray(receipt)) {
    return receipt.map((x) => String(x || "").trim()).filter(Boolean);
  }
  const m = String(receipt.method || "").trim();
  const o = String(receipt.opening || "").trim();
  const f = String(receipt.finalAns != null ? receipt.finalAns : receipt.final || "").trim();
  return [m, o, f].filter(Boolean);
}

function receiptComplete(receipt) {
  return receiptLines(receipt).length >= 3;
}

function isOffFinalReviewItem(itemKey, entry) {
  if (entry && entry.offFinal) return true;
  if (entry && OFF_FINAL.has(Number(entry.lectureNum))) return true;
  const haystack = `${itemKey || ""} ${(entry && entry.key) || ""} ${(entry && entry.path) || ""}`;
  if (/\bL2[56]\b/.test(haystack)) return true;
  if (/\bEQB-Q(79|8[0-3])\b/.test(haystack)) return true;
  const qm = haystack.match(/\bQ(79|8[0-3])\b/);
  if (qm && OFF_FINAL_BANK.has(Number(qm[1]))) return true;
  return false;
}

function trapSkillForModule(moduleNum) {
  const m = Number(moduleNum);
  if (m === 6) return 1;
  if (m === 7) return 5;
  if (m === 8) return 7;
  return 1;
}

function firstFixLine(body) {
  const lines = String(body || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const fix = lines.find((l) => /Fix|Counterexample/i.test(l)) || lines[0] || "";
  return fix.replace(/^-\s*\*[^*]+:\*\s*/, "").replace(/^-\s*/, "").trim();
}

function tierLabel(tier) {
  if (tier === "ready") return "Exam-ready ∎";
  if (tier === "patchy") return "Patchy";
  if (tier === "shaky") return "Shaky";
  return "Untested";
}

function skillForLectureNumber(num) {
  const n = Number(num);
  for (const s of FINAL_SKILLS) {
    if (s.lectures.includes(n)) return s.n;
  }
  return 0;
}

/* ---------- vault reading (read-only, cached) ---------- */

class CourseIndex {
  constructor(app) {
    this.app = app;
    this.contentCache = new Map();
    this.parsedCache = new Map();
    this._lecturesCache = null;
  }

  invalidate(path) {
    this._lecturesCache = null;
    if (!path) {
      this.contentCache.clear();
      this.parsedCache.clear();
      return;
    }
    this.contentCache.delete(path);
    for (const key of [...this.parsedCache.keys()]) {
      if (key.includes(path) || key.startsWith("global:")) this.parsedCache.delete(key);
    }
  }

  lectures() {
    if (this._lecturesCache) return this._lecturesCache;
    const out = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
      if (!fm || fm.type !== "lecture") continue;
      const number = Number(fm.lecture) || Number((file.basename.match(/^L(\d+)/) || [])[1]) || 0;
      out.push({ file, number, module: Number(fm.module) || 0, title: file.basename });
    }
    this._lecturesCache = out.sort((a, b) => a.number - b.number);
    return this._lecturesCache;
  }

  findNote(basename) {
    return this.app.metadataCache.getFirstLinkpathDest(basename, "");
  }

  /** Modules 1..8, unbundling L27 (Final Exam Review capstone) out of Module 8. */
  modules(lectures) {
    const names = Object.assign({}, FALLBACK_MODULES);
    const quizzes = this.findNote("Module Quizzes");
    const headings = quizzes ? this.app.metadataCache.getFileCache(quizzes)?.headings || [] : [];
    const quizHeadings = {};
    for (const h of headings) {
      const m = h.heading.match(/^Quiz (\d+):\s*(.+?)\s*\(Module \d+\)$/);
      if (h.level === 2 && m) {
        names[Number(m[1])] = m[2].charAt(0).toUpperCase() + m[2].slice(1);
        quizHeadings[Number(m[1])] = h.heading;
      }
    }
    const byModule = new Map();
    for (const lec of lectures) {
      if (lec.number === 27) continue; // L27 renders as a separate Final Review capstone
      if (!byModule.has(lec.module)) byModule.set(lec.module, []);
      byModule.get(lec.module).push(lec);
    }
    return [...byModule.keys()]
      .sort((a, b) => a - b)
      .map((n) => ({ number: n, name: names[n] || `Module ${n}`, lectures: byModule.get(n), quizHeading: quizHeadings[n] }));
  }

  async read(file) {
    if (this.contentCache.has(file.path)) return this.contentCache.get(file.path);
    const text = await this.app.vault.cachedRead(file);
    this.contentCache.set(file.path, text);
    return text;
  }

  peekSelfChecks(path) {
    return this.parsedCache.get(`selfChecks:${path}`) || null;
  }

  /** Self-check callouts: `> [!question]- Q1. prompt` followed by `> answer` lines. */
  async selfChecks(file) {
    if (!file) return [];
    const cacheKey = `selfChecks:${file.path}`;
    if (this.parsedCache.has(cacheKey)) return this.parsedCache.get(cacheKey);
    const lines = (await this.read(file)).split("\n");
    const start = lines.findIndex((l) => /^##\s+Self-check/i.test(l));
    if (start < 0) {
      this.parsedCache.set(cacheKey, []);
      return [];
    }
    const checks = [];
    let current = null;
    for (let i = start + 1; i < lines.length; i++) {
      const line = lines[i];
      if (/^##\s/.test(line)) break;
      const head = line.match(/^>\s*\[!question\][-+]?\s*(Q\d+)\.\s*(.*)$/);
      if (head) {
        current = { id: head[1], prompt: head[2], answer: [] };
        checks.push(current);
      } else if (current && line.startsWith(">")) {
        current.answer.push(line.replace(/^>\s?/, ""));
      } else {
        current = null;
      }
    }
    const result = checks.map((c) => ({ id: c.id, prompt: c.prompt, answer: c.answer.join("\n").trim() }));
    this.parsedCache.set(cacheKey, result);
    return result;
  }

  /** Misconception entries: `**M1.1. claim**` then `- ...` bullets. */
  async misconceptions() {
    const file = this.findNote("Misconception Catalog");
    if (!file) return [];
    const cacheKey = `misconceptions:${file.path}`;
    if (this.parsedCache.has(cacheKey)) return this.parsedCache.get(cacheKey);
    const lines = (await this.read(file)).split("\n");
    const out = [];
    let current = null;
    for (const line of lines) {
      const head = line.match(/^\*\*(M\d+\.\d+)\.\s*(.+?)\*\*\s*$/);
      if (head) {
        current = { id: head[1], claim: head[2], body: [] };
        out.push(current);
      } else if (current && /^\s*-\s/.test(line)) {
        current.body.push(line);
      } else if (current && line.trim() === "") {
        current = null;
      }
    }
    const result = out.map((m) => ({
      id: m.id,
      moduleNum: Number(m.id.slice(1).split(".")[0]) || 0,
      offFinal: OFF_FINAL_TRAPS.has(m.id),
      claim: m.claim,
      body: m.body.join("\n"),
      path: file.path,
    }));
    this.parsedCache.set(cacheKey, result);
    return result;
  }

  /** Exam Question Bank (Q1..Q87). */
  async bankQuestions() {
    const file = this.findNote("Exam Question Bank");
    if (!file) return [];
    const cacheKey = `bank:${file.path}`;
    if (this.parsedCache.has(cacheKey)) return this.parsedCache.get(cacheKey);
    const lines = (await this.read(file)).split("\n");
    const questions = [];
    let i = 0;
    while (i < lines.length) {
      const hm = lines[i].match(/^### (Q(\d+))\.\s+(.+)$/);
      if (!hm) {
        i++;
        continue;
      }
      const code = hm[1];
      const num = Number(hm[2]);
      const title = hm[3].trim();
      const heading = `${code}. ${title}`;
      i++;
      while (i < lines.length && lines[i].trim() === "") i++;
      let type = "";
      let difficulty = "";
      let pointsText = "20";
      if (i < lines.length) {
        const mm = lines[i].match(/^\*\*Type:\*\*\s*(.+?)\s*·\s*\*\*Difficulty:\*\*\s*(.+?)\s*·\s*\*\*Points:\*\*\s*(.+)$/);
        if (mm) {
          type = mm[1].trim();
          difficulty = mm[2].trim();
          pointsText = mm[3].trim();
          i++;
        }
      }
      const promptLines = [];
      const solutionLines = [];
      let inSolution = false;
      while (i < lines.length && !/^###\s+Q\d+\./.test(lines[i]) && !/^##\s/.test(lines[i])) {
        const line = lines[i];
        if (!inSolution && /^>\s*\[!success\]-\s*Solution and rubric/i.test(line)) {
          inSolution = true;
          i++;
          continue;
        }
        if (inSolution) {
          if (line.startsWith(">")) {
            solutionLines.push(line.replace(/^>\s?/, ""));
          } else if (line.trim() !== "") {
            inSolution = false;
          } else {
            inSolution = false;
          }
        } else if (!/^---+$/.test(line.trim())) {
          promptLines.push(line);
        }
        i++;
      }
      const prompt = promptLines.join("\n").trim();
      const solution = solutionLines.join("\n").trim();
      const ptsMatch = pointsText.match(/\d+/);
      const maxScore = ptsMatch ? Number(ptsMatch[0]) : 20;
      const skill = bankQuestionSkill(num);
      const offFinal = OFF_FINAL_BANK.has(num);
      const preMidterm = num <= 44;
      const rubricId = inferBankRubric(num, type, title, prompt, pointsText, skill);
      questions.push({
        id: `EQB-Q${num}`,
        num,
        code,
        title,
        heading,
        type,
        difficulty,
        pointsText,
        maxScore,
        prompt,
        solution,
        skeleton: "",
        skill,
        offFinal,
        preMidterm,
        rubric: rubricId,
        rubricId,
        provenance: "unofficial",
        sourcePath: file.path,
        sourceBasename: file.basename,
        kind: "bank",
      });
    }
    this.parsedCache.set(cacheKey, questions);
    return questions;
  }

  /** Final Exam Micro-Drills (D1..D15). Returns [] gracefully if note absent. */
  async microDrills() {
    const file = this.findNote("Final Exam Micro-Drills");
    if (!file) return [];
    const cacheKey = `microDrills:${file.path}`;
    if (this.parsedCache.has(cacheKey)) return this.parsedCache.get(cacheKey);
    const lines = (await this.read(file)).split("\n");
    const drills = [];
    let i = 0;
    while (i < lines.length) {
      const hm = lines[i].match(/^### (D(\d+))\.\s+(.+)$/);
      if (!hm) {
        i++;
        continue;
      }
      const code = hm[1];
      const num = Number(hm[2]);
      const title = hm[3].trim();
      const heading = `${code}. ${title}`;
      i++;
      while (i < lines.length && lines[i].trim() === "") i++;
      let skill = 0;
      let rubricId = "non-induction-proof";
      let maxScore = 10;
      let reviewFocus = "";
      if (i < lines.length) {
        const mm = lines[i].match(/^\*\*Skill:\*\*\s*(\d+)\s*·\s*\*\*Rubric:\*\*\s*([a-z-]+)\s*·\s*\*\*Points:\*\*\s*(\d+)(?:\s*·\s*\*\*Review focus:\*\*\s*(.+))?$/);
        if (mm) {
          skill = Number(mm[1]);
          rubricId = RUBRICS[mm[2]] ? mm[2] : "non-induction-proof";
          maxScore = Number(mm[3]) || 10;
          reviewFocus = (mm[4] || "").trim();
          i++;
        }
      }
      const promptLines = [];
      const skeletonLines = [];
      const solutionLines = [];
      let section = "prompt";
      while (i < lines.length && !/^###\s+D\d+\./.test(lines[i]) && !/^##\s/.test(lines[i])) {
        const line = lines[i];
        if (/^>\s*\[!hint\][-+]?\s*Skeleton/i.test(line)) {
          section = "skeleton";
          i++;
          continue;
        }
        if (/^>\s*\[!success\][-+]?\s*Solution/i.test(line)) {
          section = "solution";
          i++;
          continue;
        }
        if (section === "prompt") {
          if (/^>\s*\[!(?:hint|success)\]-/i.test(line)) {
            section = "other";
          } else if (!/^---+$/.test(line.trim())) {
            promptLines.push(line);
          }
        } else if (section === "skeleton") {
          if (line.startsWith(">")) skeletonLines.push(line.replace(/^>\s?/, ""));
          else section = "other";
        } else if (section === "solution") {
          if (line.startsWith(">")) solutionLines.push(line.replace(/^>\s?/, ""));
          else section = "other";
        }
        i++;
      }
      drills.push({
        id: `MD-D${num}`,
        num,
        code,
        title,
        heading,
        skill,
        rubric: rubricId,
        rubricId,
        maxScore,
        reviewFocus,
        prompt: promptLines.join("\n").trim(),
        skeleton: skeletonLines.join("\n").trim(),
        solution: solutionLines.join("\n").trim(),
        provenance: "unofficial",
        offFinal: false,
        sourcePath: file.path,
        sourceBasename: file.basename,
        kind: "micro-drill",
      });
    }
    this.parsedCache.set(cacheKey, drills);
    return drills;
  }

  /** Exam twins embedded in Practice Final Walkthrough.md. */
  async examTwins(fileArg) {
    const file = fileArg || this.findNote("Practice Final Walkthrough");
    if (!file) return [];
    const cacheKey = `twins:${file.path}`;
    if (this.parsedCache.has(cacheKey)) return this.parsedCache.get(cacheKey);
    const skillMap = { 1: 7, 2: 4, 3: 6, 4: 2, 5: 1 };
    const rubricMap = {
      1: "pumping-lemma",
      2: "algo-counting",
      3: "recurrence",
      4: "contradiction-graph",
      5: "non-induction-proof",
    };
    const lines = (await this.read(file)).split("\n");
    const twins = [];
    let currentQ = 0;
    let currentHeading = "";
    for (let i = 0; i < lines.length; i++) {
      const qh = lines[i].match(/^## (Q([1-5]))\.\s+(.+)$/);
      if (qh) {
        currentQ = Number(qh[2]);
        currentHeading = `${qh[1]}. ${qh[3].trim()}`;
        continue;
      }
      const tm = lines[i].match(/^>\s*\[!question\][-+]?\s*Exam twin:\s*(.+)$/);
      if (tm && currentQ >= 1 && currentQ <= 5) {
        const prompt = tm[1].trim();
        const ans = [];
        let j = i + 1;
        while (j < lines.length && lines[j].startsWith(">")) {
          ans.push(lines[j].replace(/^>\s?/, ""));
          j++;
        }
        i = j - 1;
        twins.push({
          id: `PF-Q${currentQ}-twin`,
          qNum: currentQ,
          code: `Q${currentQ} twin`,
          title: `Exam twin (Q${currentQ})`,
          heading: currentHeading,
          prompt,
          skeleton: "",
          solution: ans.join("\n").trim(),
          skill: skillMap[currentQ],
          rubric: rubricMap[currentQ],
          rubricId: rubricMap[currentQ],
          maxScore: 20,
          provenance: "unofficial",
          offFinal: false,
          sourcePath: file.path,
          sourceBasename: file.basename,
          kind: "twin",
        });
      }
    }
    this.parsedCache.set(cacheKey, twins);
    return twins;
  }

  /**
   * Practice final paper parser for both "Practice Final Walkthrough" (official)
   * and "Practice Final Exam" (mock). Tolerates both folded and unfolded walkthroughs
   * while strictly keeping all solution spoilers out of prompts.
   */
  async practicePaperQuestions(basename) {
    const file = this.findNote(basename);
    if (!file) return [];
    const cacheKey = `paper:${file.path}`;
    if (this.parsedCache.has(cacheKey)) return this.parsedCache.get(cacheKey);
    const text = await this.read(file);
    let questions = [];
    if (/Walkthrough/i.test(file.basename)) {
      questions = this._parseOfficialWalkthrough(file, text);
    } else {
      questions = this._parseMockFinal(file, text);
    }
    this.parsedCache.set(cacheKey, questions);
    return questions;
  }

  _parseOfficialWalkthrough(file, text) {
    const metaMap = {
      1: { skill: 7, rubricId: "pumping-lemma", maxScore: 20, provenance: "official" },
      2: { skill: 4, rubricId: "algo-counting", maxScore: 20, provenance: "official" },
      3: { skill: 6, rubricId: "recurrence", maxScore: 20, provenance: "official" },
      4: { skill: 2, rubricId: "contradiction-graph", maxScore: 20, provenance: "official" },
      5: { skill: 1, rubricId: "non-induction-proof", maxScore: 20, provenance: "official" },
    };
    const lines = text.split("\n");
    const sections = [];
    let current = null;
    for (const line of lines) {
      const qh = line.match(/^## (Q([1-5]))\.\s+(.+)$/);
      if (qh) {
        current = { code: qh[1], qNum: Number(qh[2]), title: qh[3].trim(), lines: [] };
        sections.push(current);
      } else if (/^##\s/.test(line) || /^---+$/.test(line.trim())) {
        current = null;
      } else if (current) {
        current.lines.push(line);
      }
    }

    const spoilerLineRe = /^(?:\*\*Solution|>\s*\[!(?:success|exam|tip|warning|question)\]|!\[\[PF-practice-final-mst\.svg\]\])/i;
    const hardSpoilerGuard = /\*\*Solution|PF-practice-final-mst\.svg|total weight 65|1\^\{p\+2\}|d_1\(-1\)\^n/i;

    return sections.map((sec) => {
      const meta = metaMap[sec.qNum];
      const promptBody = [];
      for (const line of sec.lines) {
        if (spoilerLineRe.test(line.trim())) break;
        if (hardSpoilerGuard.test(line)) break;
        promptBody.push(line);
      }
      const cleanPromptBody = promptBody.join("\n").trim();
      const prompt = cleanPromptBody ? `**${sec.code}. ${sec.title}**\n\n${cleanPromptBody}` : `**${sec.code}. ${sec.title}**`;

      // Extract solution (works whether folded inside > [!success]- or unfolded after **Solution)
      const solParts = [];
      let foundFolded = false;
      let i = 0;
      while (i < sec.lines.length) {
        const line = sec.lines[i];
        if (/^>\s*\[!success\][-+]?\s*Solution/i.test(line)) {
          foundFolded = true;
          const block = [];
          i++;
          while (i < sec.lines.length && sec.lines[i].startsWith(">")) {
            block.push(sec.lines[i].replace(/^>\s?/, ""));
            i++;
          }
          solParts.push(block.join("\n").trim());
          continue;
        }
        i++;
      }
      if (!foundFolded) {
        const unfolded = [];
        let collecting = false;
        for (const line of sec.lines) {
          if (!collecting && (/^\*\*Solution/i.test(line) || /^!\[\[PF-practice-final-mst\.svg\]\]/i.test(line))) {
            collecting = true;
          } else if (collecting && /^>\s*\[!(?:question|exam|tip|warning)\]/i.test(line)) {
            break;
          }
          if (collecting) unfolded.push(line);
        }
        if (unfolded.length) solParts.push(unfolded.join("\n").trim());
      }
      // Append review-session notes if present
      for (let k = 0; k < sec.lines.length; k++) {
        if (/^>\s*\[!exam\][-+]?\s*From the review session/i.test(sec.lines[k])) {
          const rev = [];
          k++;
          while (k < sec.lines.length && sec.lines[k].startsWith(">")) {
            rev.push(sec.lines[k].replace(/^>\s?/, ""));
            k++;
          }
          if (rev.length) solParts.push(`**From the review session:**\n${rev.join("\n").trim()}`);
        }
      }

      return {
        id: `PF-Q${sec.qNum}`,
        qNum: sec.qNum,
        code: sec.code,
        title: sec.title,
        heading: `${sec.code}. ${sec.title}`,
        prompt,
        skeleton: "",
        solution: solParts.filter(Boolean).join("\n\n").trim(),
        skill: meta.skill,
        rubric: meta.rubricId,
        rubricId: meta.rubricId,
        maxScore: meta.maxScore,
        provenance: "official",
        offFinal: false,
        sourcePath: file.path,
        sourceBasename: file.basename,
        kind: "paper",
        paperKey: "official-practice-final",
      };
    });
  }

  _parseMockFinal(file, text) {
    const metaMap = {
      1: { skill: 7, rubricId: "pumping-lemma", maxScore: 20, provenance: "unofficial" },
      2: { skill: 4, secondarySkill: 3, rubricId: "algo-counting", maxScore: 20, provenance: "unofficial" },
      3: { skill: 6, rubricId: "recurrence", maxScore: 20, provenance: "unofficial" },
      4: { skill: 2, rubricId: "contradiction-graph", maxScore: 20, provenance: "unofficial" },
      5: { skill: 5, secondarySkill: 1, rubricId: "algo-counting", maxScore: 20, provenance: "unofficial" },
    };
    const lines = text.split("\n");
    const prompts = new Map();
    const titles = new Map();
    const solutions = new Map();

    // Parse ## The exam
    const examStart = lines.findIndex((l) => /^##\s+The exam/i.test(l));
    if (examStart >= 0) {
      let curNum = 0;
      let buf = [];
      const flush = () => {
        if (curNum) prompts.set(curNum, buf.join("\n").trim());
      };
      for (let i = examStart + 1; i < lines.length; i++) {
        const line = lines[i];
        if (/^##\s/.test(line) || /^---+$/.test(line.trim())) break;
        const pm = line.match(/^\*\*([1-5])\.\s+(.+?)\*\*(.*)$/);
        if (pm) {
          flush();
          curNum = Number(pm[1]);
          titles.set(curNum, pm[2].trim());
          buf = [line];
        } else if (curNum) {
          buf.push(line);
        }
      }
      flush();
    }

    // Parse ## Solutions and rubric
    const solStart = lines.findIndex((l) => /^##\s+Solutions and rubric/i.test(l));
    if (solStart >= 0) {
      for (let i = solStart + 1; i < lines.length; i++) {
        const line = lines[i];
        if (/^##\s/.test(line)) break;
        const sm = line.match(/^>\s*\[!success\][-+]?\s*Q([1-5])\s+solution/i);
        if (sm) {
          const qNum = Number(sm[1]);
          const body = [];
          let j = i + 1;
          while (j < lines.length && lines[j].startsWith(">")) {
            body.push(lines[j].replace(/^>\s?/, ""));
            j++;
          }
          solutions.set(qNum, body.join("\n").trim());
          i = j - 1;
        }
      }
    }

    const out = [];
    for (let qNum = 1; qNum <= 5; qNum++) {
      if (!prompts.has(qNum)) continue;
      const meta = metaMap[qNum];
      out.push({
        id: `MOCK-Q${qNum}`,
        qNum,
        code: `Q${qNum}`,
        title: titles.get(qNum) || `Question ${qNum}`,
        heading: "The exam",
        prompt: prompts.get(qNum),
        skeleton: "",
        solution: solutions.get(qNum) || "",
        skill: meta.skill,
        secondarySkill: meta.secondarySkill || null,
        rubric: meta.rubricId,
        rubricId: meta.rubricId,
        maxScore: meta.maxScore,
        provenance: "unofficial",
        offFinal: false,
        sourcePath: file.path,
        sourceBasename: file.basename,
        kind: "paper",
        paperKey: "mock-final",
      });
    }
    return out;
  }

  /**
   * All final-scope practice items for Proof Studio drills (Skills 1..7).
   * Strictly excludes Q1..Q44, Q79..Q83, L25/L26, HW6/HW7, and un-sat official/mock papers.
   */
  async finalScopeQuestions() {
    const [bank, drills, twins] = await Promise.all([
      this.bankQuestions(),
      this.microDrills(),
      this.examTwins(),
    ]);
    const finalBank = bank.filter((q) => q.skill >= 1 && q.skill <= 7 && !q.offFinal && !q.preMidterm);
    const finalDrills = drills.filter((q) => q.skill >= 1 && q.skill <= 7 && !q.offFinal);
    const finalTwins = twins.filter((q) => q.skill >= 1 && q.skill <= 7 && !q.offFinal);
    return [...finalDrills, ...finalBank, ...finalTwins];
  }

  folderFiles(folderName, images) {
    const files = images ? this.app.vault.getFiles() : this.app.vault.getMarkdownFiles();
    return files.filter((f) => {
      if (images && f.extension !== "svg") return false;
      if (f.basename === "_index") return false;
      return f.parent && f.parent.name === folderName;
    });
  }

  folderIndex(folderName) {
    return this.app.vault
      .getMarkdownFiles()
      .find((f) => f.basename === "_index" && f.parent && f.parent.name === folderName);
  }
}

/* ---------- student runtime work store (my-work/, never wiki/) ---------- */

class WorkStore {
  constructor(plugin) {
    this.plugin = plugin;
    this.app = plugin.app;
  }

  workFolder() {
    const raw = String((this.plugin.data && this.plugin.data.settings && this.plugin.data.settings.workFolder) || "my-work")
      .replace(/\\/g, "/")
      .replace(/^\/+|\/+$/g, "");
    if (!raw || raw === "wiki" || raw.startsWith("wiki/") || raw.includes("..")) return "my-work";
    return raw;
  }

  _assertSafePath(relPath) {
    const clean = String(relPath || "").replace(/\\/g, "/").replace(/^\/+/, "");
    if (!clean || clean === "wiki" || clean.startsWith("wiki/") || clean.includes("..")) {
      throw new Error(`WorkStore refused unsafe path: ${relPath}`);
    }
    return clean;
  }

  async ensureFolder(relPath) {
    const clean = this._assertSafePath(relPath).replace(/\/+$/, "");
    const parts = clean.split("/").filter(Boolean);
    let prefix = "";
    for (const part of parts) {
      prefix = prefix ? `${prefix}/${part}` : part;
      const existing = this.app.vault.getAbstractFileByPath(prefix);
      if (!existing && typeof this.app.vault.createFolder === "function") {
        try {
          await this.app.vault.createFolder(prefix);
        } catch (_err) {
          // Folder may already exist on disk or in another leaf.
        }
      }
    }
    return clean;
  }

  _uniquePath(baseWithoutExt, ext) {
    let candidate = `${baseWithoutExt}.${ext}`;
    let n = 2;
    while (this.app.vault.getAbstractFileByPath(candidate)) {
      candidate = `${baseWithoutExt}-${n}.${ext}`;
      n++;
    }
    return this._assertSafePath(candidate);
  }

  async saveAttempt(record) {
    if (this.plugin.data.settings.writeMarkdownLogs === false) return null;
    if (typeof this.app.vault.create !== "function") return null;
    const folder = await this.ensureFolder(`${this.workFolder()}/attempts`);
    const atDate = record.at ? new Date(record.at) : new Date();
    const qSlug = safeSlug(record.questionId);
    const filePath = this._uniquePath(`${folder}/${fileStamp(atDate)}-${qSlug}`, "md");

    const sourceBasename = record.sourceBasename || "Exam Question Bank";
    const sourceLink = record.sourceHeading ? `[[${sourceBasename}#${record.sourceHeading}]]` : `[[${sourceBasename}]]`;
    const divLine = record.allEquivalent ? 0 : Math.max(0, Number(record.firstDivergenceLine) || 0);
    const yaml = [
      "---",
      `type: "proof-attempt"`,
      `question_id: "${String(record.questionId || "").replace(/"/g, '\\"')}"`,
      `source: "[[${sourceBasename}]]"`,
      `skill: ${Number(record.skill) || 0}`,
      `fade_level: "${record.fade || "F2"}"`,
      `mode: "${record.mode || "typed"}"`,
      `rubric: "${record.rubricId || "non-induction-proof"}"`,
      `confidence: "${record.confidence || "shaky"}"`,
      `score: ${Number(record.score) || 0}`,
      `max_score: ${Number(record.maxScore) || 20}`,
      `first_divergence_line: ${divLine}`,
      `misconception: "${String(record.misconception || "").replace(/"/g, '\\"')}"`,
      `attempted_at: "${localIso(atDate)}"`,
      "---",
    ].join("\n");

    const linesMd = record.mode === "paper-photo" && record.scanPath
      ? `![[${record.scanPath}]]\n\n${(record.committedLines || []).map((l, idx) => `- **L${idx + 1}:** ${l}`).join("\n")}`
      : (record.committedLines || []).map((l, idx) => `- **L${idx + 1}:** ${l}`).join("\n");

    const rubricLines = [];
    if (record.rubricBreakdown && Array.isArray(record.rubricBreakdown.buckets)) {
      for (const b of record.rubricBreakdown.buckets) {
        rubricLines.push(`### ${b.name} (${b.earned}/${b.max})`);
        for (const item of b.items) {
          rubricLines.push(`- [${item.checked ? "x" : " "}] ${item.label} (+${item.points})`);
        }
      }
    }

    const divSummary = record.allEquivalent
      ? "All lines logically equivalent (`L0`)."
      : `**First diverging line:** L${divLine}\n\n${record.divergenceNote || ""}`;

    const body = [
      yaml,
      "",
      `# ${record.questionId}${record.title ? ` — ${record.title}` : ""}`,
      "",
      `- **Source:** ${sourceLink}`,
      `- **Solution provenance:** ${record.provenance === "official" ? "Official sample solution" : "Brain-authored · unofficial"}`,
      `- **Score:** ${record.score}/${record.maxScore} · **Fade:** ${record.fade || "F2"} · **Confidence:** ${record.confidence || "shaky"}${record.overconfident ? " · **Overconfident miss**" : ""}${record.usedHint ? " · **Hint used**" : ""}`,
      `- **Time spent:** ${formatMmSs(record.elapsedSec)}`,
      "",
      "## Committed Proof",
      "",
      linesMd || "_No lines recorded._",
      "",
      "## Hendrix Rubric Breakdown",
      "",
      rubricLines.join("\n") || "_No rubric items recorded._",
      "",
      "## First Diverging Line & Self-Explanation",
      "",
      divSummary,
      record.misconception ? `\n- **Trap tagged:** ${record.misconception} ([[Misconception Catalog]])` : "",
      "",
      ...(record.brainReview
        ? ["## Math-Brain Review", "", "_Claude Code's second opinion against the same rubric; your checklist above is the grade of record._", "", this.plugin.brainClient.reviewMarkdown(record.brainReview), ""]
        : []),
    ].join("\n");

    await this.app.vault.create(filePath, body);
    return filePath;
  }

  /** A Math-Brain transcript as an ordinary note, so the math renders in reading view and stays searchable. */
  async saveChat(messages) {
    if (typeof this.app.vault.create !== "function") return null;
    const turns = Array.isArray(messages) ? messages.filter((m) => m && (m.text || (Array.isArray(m.images) && m.images.length))) : [];
    if (!turns.length) return null;
    const folder = await this.ensureFolder(`${this.workFolder()}/chats`);
    const now = new Date();
    const filePath = this._uniquePath(`${folder}/${fileStamp(now)}-math-brain-chat`, "md");
    const yaml = ["---", `type: "math-brain-chat"`, `saved_at: "${localIso(now)}"`, `turns: ${turns.length}`, "---"].join("\n");
    const body = turns
      .map((m) => {
        if (m.role !== "user") return inlineSvgFences(normalizeMath(stripBanner(m.text || "")));
        const embeds = (Array.isArray(m.images) ? m.images : []).filter((im) => im && im.path).map((im) => `![[${im.path}]]`);
        const lines = [...embeds, ...(m.text ? String(m.text).split("\n") : [])];
        return `> [!question] You\n> ${lines.join("\n> ")}`;
      })
      .join("\n\n");
    await this.app.vault.create(filePath, `${yaml}\n\n# Math-Brain chat\n\n${body}\n`);
    return filePath;
  }

  /** A picture sent to Math-Brain, kept beside the saved chats so the transcript can embed it. */
  async saveChatImage(image) {
    if (!image || !image.bytes || typeof this.app.vault.createBinary !== "function") return null;
    const folder = await this.ensureFolder(`${this.workFolder()}/chats/pictures`);
    const stem = safeSlug(String(image.name || "picture").replace(/\.[^.]+$/, "")).slice(0, 40) || "picture";
    const ext = CHAT_IMAGE_TYPES[image.mime] || image.ext || "png";
    const filePath = this._uniquePath(`${folder}/${fileStamp()}-${stem}`, ext);
    const bytes = image.bytes instanceof Uint8Array ? image.bytes : new Uint8Array(image.bytes);
    try {
      await this.app.vault.createBinary(filePath, bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
    } catch (_err) {
      return null;
    }
    return filePath;
  }

  async saveScan(questionId, arrayBuffer, ext) {
    const cleanExt = ["png", "jpg", "jpeg", "webp"].includes(String(ext || "").toLowerCase())
      ? String(ext).toLowerCase()
      : "png";
    const folder = await this.ensureFolder(`${this.workFolder()}/scans`);
    const filePath = this._uniquePath(`${folder}/${fileStamp()}-${safeSlug(questionId)}`, cleanExt);
    if (typeof this.app.vault.createBinary === "function") {
      await this.app.vault.createBinary(filePath, arrayBuffer);
    } else if (typeof this.app.vault.create === "function") {
      await this.app.vault.create(filePath, "");
    }
    return filePath;
  }

  async saveExamReport(report) {
    if (this.plugin.data.settings.writeMarkdownLogs === false) return null;
    if (typeof this.app.vault.create !== "function") return null;
    const folder = await this.ensureFolder(`${this.workFolder()}/exams`);
    const atDate = report.at ? new Date(report.at) : new Date();
    const filePath = this._uniquePath(`${folder}/${fileStamp(atDate)}-${safeSlug(report.paperKey || "exam")}`, "md");

    const yaml = [
      "---",
      `type: "exam-sitting"`,
      `paper: "${String(report.paper || "").replace(/"/g, '\\"')}"`,
      `paper_key: "${String(report.paperKey || "").replace(/"/g, '\\"')}"`,
      `total_score: ${Number(report.totalScore) || 0}`,
      `max_score: ${Number(report.maxScore) || 100}`,
      `elapsed_sec: ${Number(report.elapsedSec) || 0}`,
      `sat_at: "${localIso(atDate)}"`,
      "---",
    ].join("\n");

    const rows = (report.questions || []).map((q) => {
      return `| Q${q.qNum} (${q.questionId}) | Skill ${q.skill} | ${q.score}/${q.maxScore} | ${formatMmSs(q.elapsedSec)} | ${q.firstDivergenceLine ? `L${q.firstDivergenceLine}` : "L0"} | ${q.misconception || "—"} |`;
    });

    const details = (report.questions || []).map((q) => {
      const lines = q.scanPath
        ? `![[${q.scanPath}]]`
        : (q.committedLines || []).map((l, idx) => `- **L${idx + 1}:** ${l}`).join("\n");
      return [
        `### Q${q.qNum} · ${q.questionId} (${q.score}/${q.maxScore})`,
        "",
        lines || "_No written lines._",
        q.divergenceNote ? `\n**Self-explanation:** ${q.divergenceNote}` : "",
      ].join("\n");
    });

    const content = [
      yaml,
      "",
      `# Blind Exam Sitting — ${report.paper}`,
      "",
      `- **Source:** [[${report.paper}]]`,
      `- **Total score:** ${report.totalScore}/${report.maxScore} · **Total time:** ${formatMmSs(report.elapsedSec)}`,
      "",
      "| Question | Skill | Score | Lap | Divergence | Trap |",
      "|---|---|---|---|---|---|",
      ...rows,
      "",
      "## Question Notes",
      "",
      ...details,
      "",
      "## Follow-up",
      "",
      "- Review gaps in [[L27 Final Exam Review]], [[Exam Question Bank]], and [[Notes Sheet Guide]].",
      "",
    ].join("\n");

    await this.app.vault.create(filePath, content);
    return filePath;
  }

  async appendNotesPatch({ skill, trapId, questionId, text }) {
    const cleanText = String(text || "").trim().replace(/\s+/g, " ");
    if (!cleanText) return { path: null, added: false };
    const folder = await this.ensureFolder(this.workFolder());
    const filePath = this._assertSafePath(`${folder}/Notes Sheet Patches.md`);
    const skillNum = Number(skill) || 0;
    const skillMeta = FINAL_SKILLS.find((s) => s.n === skillNum);
    const heading = skillMeta ? `## Skill ${skillMeta.n}: ${skillMeta.name}` : "## General Proof Rules";
    const bullet = `- ${trapId ? `[${trapId}] ` : ""}${cleanText}${questionId ? ` (${questionId})` : ""}`;

    const existing = this.app.vault.getAbstractFileByPath(filePath);
    if (!existing) {
      if (typeof this.app.vault.create !== "function") return { path: filePath, added: false };
      const initial = [
        "---",
        `type: "notes-patches"`,
        `updated: "${dayKey()}"`,
        "---",
        "",
        "# Notes Sheet Patches",
        "",
        "Pinned fixes from Proof Studio and Spot the Flaw to copy onto your double-sided [[Notes Sheet Guide|notes page]].",
        "",
        heading,
        "",
        bullet,
        "",
      ].join("\n");
      await this.app.vault.create(filePath, initial);
      return { path: filePath, added: true };
    }

    const readFn = typeof this.app.vault.read === "function" ? "read" : "cachedRead";
    const current = await this.app.vault[readFn](existing);
    if (current.includes(bullet)) {
      return { path: filePath, added: false };
    }

    const lines = current.split("\n");
    const headingPrefix = skillMeta ? `## Skill ${skillMeta.n}` : "## General Proof Rules";
    const hIdx = lines.findIndex((l) => l.trim().startsWith(headingPrefix));
    let nextContent;
    if (hIdx >= 0) {
      let insertAt = lines.length;
      for (let i = hIdx + 1; i < lines.length; i++) {
        if (/^##\s/.test(lines[i])) {
          insertAt = i;
          break;
        }
      }
      while (insertAt > hIdx + 1 && lines[insertAt - 1].trim() === "") insertAt--;
      lines.splice(insertAt, 0, bullet);
      nextContent = lines.join("\n").replace(/\n*$/, "\n");
    } else {
      nextContent = `${current.replace(/\n*$/, "")}\n\n${heading}\n\n${bullet}\n`;
    }

    if (typeof this.app.vault.modify === "function") {
      await this.app.vault.modify(existing, nextContent);
    } else if (typeof this.app.vault.process === "function") {
      await this.app.vault.process(existing, () => nextContent);
    }
    return { path: filePath, added: true };
  }
}

/* ---------- the plugin ---------- */

class QedHomePlugin extends Plugin {
  async onload() {
    await this.loadState();
    this.course = new CourseIndex(this.app);
    this.workStore = new WorkStore(this);
    this._dirtySave = false;
    this.saveHandle = null;
    this.timerIntervalHandle = null;

    this.brainClient = new MathBrainClient(this);

    this.registerView(VIEW_TYPE, (leaf) => new QedHomeView(leaf, this));
    this.registerView(STUDIO_VIEW_TYPE, (leaf) => new QedStudioView(leaf, this));
    this.registerView(CHAT_VIEW_TYPE, (leaf) => new QedChatView(leaf, this));
    this.registerView(READER_VIEW_TYPE, (leaf) => new QedReaderView(leaf, this));
    this.addRibbonIcon("sigma", "Open Q.E.D. home", () => this.activateHome());
    this.addRibbonIcon("messages-square", "Ask Math-Brain", () => this.activateChat());
    this.addSettingTab(new QedSettingTab(this.app, this));

    this.lectureStatus = this.addStatusBarItem();
    this.lectureStatus.addClass("qed-status", "mod-clickable");
    this.lectureStatus.addEventListener("click", () => this.openLectureModal());

    this.dueStatus = this.addStatusBarItem();
    this.dueStatus.addClass("qed-status", "qed-due-status", "mod-clickable");
    this.dueStatus.addEventListener("click", () => this.startDueReviews());

    this.timerStatus = this.addStatusBarItem();
    this.timerStatus.addClass("qed-status", "qed-timer", "mod-clickable");
    this.timerStatus.addEventListener("click", () => {
      if (this.data.timer) new TimerModal(this).open();
    });

    this.addCommands();
    this.registerMarkdownPostProcessor((el, ctx) => this.decorateSelfChecks(el, ctx));

    this.registerEvent(this.app.workspace.on("file-open", (file) => this.handleFileOpen(file)));
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (leaf && leaf.view instanceof QedHomeView && leaf.view.dirty) {
          leaf.view.dirty = false;
          leaf.view.drawHome();
        }
        this.refreshLectureStatus();
      })
    );
    const onVaultChange = (file) => {
      this.course.invalidate(file && file.path);
      this.markHomeDirty();
    };
    this.registerEvent(this.app.vault.on("modify", onVaultChange));
    this.registerEvent(this.app.vault.on("create", onVaultChange));
    this.registerEvent(this.app.vault.on("delete", onVaultChange));
    this.registerEvent(this.app.vault.on("rename", onVaultChange));

    this.app.workspace.onLayoutReady(() => {
      this.refreshLectureStatus();
      this.refreshDueStatus();
      this.tickTimer();
      this.ensureTimerInterval();
      if (this.data.settings.openOnStartup) this.activateHome();
    });
  }

  onunload() {
    if (this.brainClient) this.brainClient.stop();
    if (this.saveHandle) {
      window.clearTimeout(this.saveHandle);
      this.saveHandle = null;
    }
    if (this._dirtySave) {
      this._dirtySave = false;
      this.saveData(this.data);
    }
    this.stopTimerInterval();
  }

  /* ----- state & migration ----- */

  async loadState() {
    const saved = (await this.loadData()) || {};
    const prevVersion = saved.settingsVersion || 1;
    this.data = Object.assign({}, DEFAULT_DATA, saved);
    this.data.settings = Object.assign({}, DEFAULT_DATA.settings, saved.settings || {});
    this.data.lectures = saved.lectures || {};
    this.data.activity = saved.activity || {};
    this.data.attempts = saved.attempts || {};
    this.data.attemptLog = Array.isArray(saved.attemptLog) ? saved.attemptLog : [];
    this.data.skills = saved.skills || {};
    this.data.reviews = saved.reviews || {};
    this.data.papers = Array.isArray(saved.papers) ? saved.papers : [];
    this.data.notesPatches = Array.isArray(saved.notesPatches) ? saved.notesPatches : [];
    this.data.activeSitting = saved.activeSitting || null;
    this.data.settings.chat = Object.assign({}, DEFAULT_CHAT_SETTINGS, (saved.settings && saved.settings.chat) || {});
    this.data.drillWork = saved.drillWork && typeof saved.drillWork === "object" ? saved.drillWork : {};
    const savedChat = saved.chat || {};
    this.data.chat = {
      sessionId: savedChat.sessionId || null,
      startedAt: savedChat.startedAt || null,
      messages: Array.isArray(savedChat.messages) ? savedChat.messages.slice(-CHAT_MAX_MESSAGES) : [],
    };

    if (prevVersion < 2 && Number(this.data.settings.practiceMinutes) === 120) {
      this.data.settings.practiceMinutes = 150;
    }
    if (!["final", "full"].includes(this.data.settings.homeMode)) {
      this.data.settings.homeMode = "final";
    }
    this.data.settingsVersion = SETTINGS_VERSION;
  }

  saveProgress() {
    this._dirtySave = true;
    window.clearTimeout(this.saveHandle);
    this.saveHandle = window.setTimeout(() => {
      this._dirtySave = false;
      this.saveHandle = null;
      this.saveData(this.data);
    }, 400);
  }

  lectureState(path) {
    if (!this.data.lectures[path]) {
      this.data.lectures[path] = { visited: 0, checks: {}, mastered: false, masteredOverride: null };
    }
    return this.data.lectures[path];
  }

  bumpActivity() {
    const key = dayKey();
    this.data.activity[key] = (this.data.activity[key] || 0) + 1;
  }

  skillForLecture(num) {
    return skillForLectureNumber(num);
  }

  setCheck(path, id, value) {
    const state = this.lectureState(path);
    if (value) state.checks[id] = value;
    else delete state.checks[id];
    state.masteredOverride = null;
    if (value === "got" || value === "again") {
      this.bumpActivity();
    }
    const lec = this.course ? this.course.lectures().find((l) => l.file.path === path) : null;
    if (lec && !OFF_FINAL.has(lec.number)) {
      const itemKey = `check:${path}:${id}`;
      if (value === "again") {
        this.scheduleReview(
          itemKey,
          { kind: "check", key: id, path, lectureNum: lec.number, skill: this.skillForLecture(lec.number) },
          false
        );
      } else if (value === "got") {
        this.scheduleReview(
          itemKey,
          { kind: "check", key: id, path, lectureNum: lec.number, skill: this.skillForLecture(lec.number) },
          true
        );
      } else {
        delete this.data.reviews[itemKey];
      }
    }
    if (lec && this.course && !this.course.peekSelfChecks(path)) {
      this.course.selfChecks(lec.file).catch(() => {});
    }
    this.saveProgress();
    this.refreshAll();
  }

  toggleMastered(path) {
    const state = this.lectureState(path);
    let current;
    if (typeof state.masteredOverride === "boolean") {
      current = state.masteredOverride;
    } else if (state.mastered) {
      current = true;
    } else {
      const cached = this.course ? this.course.peekSelfChecks(path) : null;
      if (cached && cached.length > 0) {
        const got = cached.filter((c) => state.checks[c.id] === "got").length;
        current = got === cached.length;
      } else {
        current = false;
      }
    }
    const next = !current;
    state.mastered = next;
    state.masteredOverride = next;
    if (next) this.bumpActivity();
    this.saveProgress();
    this.refreshAll();
    return next;
  }

  /** Score in [0, 1] and display status for one lecture (no free 0.2 open-file bonus). */
  async lectureProgress(lecture) {
    const checks = await this.course.selfChecks(lecture.file);
    const state = this.data.lectures[lecture.file.path] || { visited: 0, checks: {}, mastered: false, masteredOverride: null };
    const got = checks.filter((c) => state.checks[c.id] === "got").length;
    const total = checks.length;
    const mastered =
      typeof state.masteredOverride === "boolean"
        ? state.masteredOverride
        : !!state.mastered || (total > 0 && got === total);
    const started = state.visited > 0 || Object.keys(state.checks).length > 0;
    const score = mastered ? 1 : total ? got / total : 0;
    return { got, total, mastered, started, score, status: mastered ? "mastered" : started ? "progress" : "none" };
  }

  streak() {
    let count = 0;
    let day = addDays(new Date(), 0);
    if (!this.data.activity[dayKey(day)]) day = addDays(day, -1);
    while (this.data.activity[dayKey(day)]) {
      count++;
      day = addDays(day, -1);
    }
    return count;
  }

  /* ----- readiness, fading, spaced review & question picking ----- */

  skillFade(skillNum) {
    const k = String(skillNum);
    if (!this.data.skills[k]) {
      this.data.skills[k] = { fade: "F1", f1Done: false, f2Passes: 0, f3Passes: 0 };
    }
    return this.data.skills[k];
  }

  updateSkillFade(skillNum, payload) {
    const n = Number(skillNum);
    if (!(n >= 1 && n <= 7)) return null;
    const st = this.skillFade(n);
    const p = payload || {};
    if (p.f1SelfExplain && String(p.f1SelfExplain).trim().length >= 10) {
      st.f1Done = true;
      if (st.fade === "F1") st.fade = "F2";
    }
    const ratio = p.maxScore > 0 ? p.score / p.maxScore : 0;
    if (p.fade === "F2" && ratio >= 0.8 && p.structureFull) {
      st.f2Passes = (st.f2Passes || 0) + 1;
      if (st.fade === "F1" || st.fade === "F2") st.fade = "F3";
    }
    if (p.fade === "F3" && ratio >= 0.9 && p.structureFull && !p.usedHint) {
      st.f3Passes = (st.f3Passes || 0) + 1;
      st.fade = "ready";
    }
    return st;
  }

  skillReadiness(skillNum, nowMs = Date.now()) {
    const n = Number(skillNum);
    const matching = (this.data.attemptLog || []).filter((a) => Number(a.skill) === n);
    const recent = matching.slice(-3);
    const overdueCount = Object.entries(this.data.reviews || {}).filter(([k, r]) => {
      if (!r || r.kind !== "drill" || Number(r.skill) !== n) return false;
      if (isOffFinalReviewItem(k, r)) return false;
      return r.dueAt <= nowMs;
    }).length;

    if (recent.length === 0) {
      return {
        tier: "untested",
        label: tierLabel("untested"),
        pct: 0,
        avg20: 0,
        count: 0,
        recentCount: 0,
        coldCount: 0,
        overdueCount,
        latest: null,
      };
    }

    const avg20 =
      recent.reduce((sum, a) => sum + (a.maxScore > 0 ? (a.score / a.maxScore) * 20 : 0), 0) / recent.length;
    const coldCount = recent.filter((a) => !a.usedHint && (a.fade === "F3" || !a.fade)).length;
    const latest = recent[recent.length - 1];

    let tier = "patchy";
    if (avg20 < 13 || overdueCount > 0 || !!latest.overconfident) {
      tier = "shaky";
    } else if (recent.length >= 2 && coldCount >= 1 && avg20 >= 16 && overdueCount === 0 && !latest.overconfident) {
      tier = "ready";
    }

    return {
      tier,
      label: tierLabel(tier),
      pct: Math.min(1, Math.max(0, avg20 / 20)),
      avg20,
      count: matching.length,
      recentCount: recent.length,
      coldCount,
      overdueCount,
      latest,
    };
  }

  scheduleReview(itemKey, meta, passed, nowMs = Date.now()) {
    if (!itemKey) return null;
    const existing = this.data.reviews[itemKey];
    const examMs = new Date(this.data.settings.examAt).getTime();
    const clampLimit = !isNaN(examMs) ? examMs - 4 * 3600 * 1000 : NaN;
    const clampDue = (raw) => (!isNaN(clampLimit) && clampLimit > nowMs ? Math.min(raw, clampLimit) : raw);

    if (!passed) {
      if (existing) {
        existing.lapses = (existing.lapses || 0) + 1;
        existing.stage = 0;
        existing.dueAt = nowMs + STAGE_DELAYS_MS[0];
        existing.lastAt = nowMs;
        if (meta) {
          if (meta.kind) existing.kind = meta.kind;
          if (meta.key) existing.key = meta.key;
          if (meta.skill != null) existing.skill = Number(meta.skill);
        }
        return existing;
      }
      const created = Object.assign(
        { kind: "drill", key: itemKey, skill: 0 },
        meta || {},
        {
          stage: 0,
          lapses: 0,
          dueAt: nowMs + STAGE_DELAYS_MS[0],
          lastAt: nowMs,
        }
      );
      this.data.reviews[itemKey] = created;
      return created;
    }

    if (!existing) return null;
    const nextStage = (existing.stage || 0) + 1;
    if (nextStage >= STAGE_DELAYS_MS.length) {
      delete this.data.reviews[itemKey];
      return null;
    }
    existing.stage = nextStage;
    existing.dueAt = clampDue(nowMs + STAGE_DELAYS_MS[nextStage]);
    existing.lastAt = nowMs;
    return existing;
  }

  dueReviews(nowMs = Date.now()) {
    return Object.entries(this.data.reviews || {})
      .filter(([k, r]) => r && r.dueAt <= nowMs && !isOffFinalReviewItem(k, r))
      .map(([itemKey, r]) => Object.assign({ itemKey }, r))
      .sort((a, b) => a.dueAt - b.dueAt);
  }

  nextWeakSkill(nowMs = Date.now()) {
    const gapSet = new Set([3, 5]);
    const scored = FINAL_SKILLS.map((skill) => {
      const readiness = this.skillReadiness(skill.n, nowMs);
      let rank = 2;
      if (readiness.tier === "shaky") rank = 0;
      else if (readiness.tier === "untested") rank = gapSet.has(skill.n) ? 1 : 2;
      else if (readiness.tier === "patchy") rank = 3;
      else rank = 4;
      return Object.assign({}, skill, { readiness, _rank: rank });
    });
    scored.sort((a, b) => {
      if (a._rank !== b._rank) return a._rank - b._rank;
      if (a.readiness.overdueCount !== b.readiness.overdueCount) {
        return b.readiness.overdueCount - a.readiness.overdueCount;
      }
      if (a.readiness.avg20 !== b.readiness.avg20) return a.readiness.avg20 - b.readiness.avg20;
      return a.n - b.n;
    });
    const best = scored[0];
    delete best._rank;
    return best;
  }

  async pickSprintQuestion(forcedSkill, nowMs = Date.now()) {
    const all = await this.course.finalScopeQuestions();
    if (!all.length) return null;
    const skillNum = forcedSkill ? Number(forcedSkill) : null;
    const pool = skillNum ? all.filter((q) => q.skill === skillNum) : all;
    const candidates = pool.length ? pool : all;

    // 1. Due spaced-review drill in scope
    const dueIds = new Set(
      this.dueReviews(nowMs)
        .filter((r) => r.kind === "drill" && (!skillNum || Number(r.skill) === skillNum))
        .map((r) => r.key)
    );
    const dueMatch = candidates.find((q) => dueIds.has(q.id));
    if (dueMatch) return dueMatch;

    // 2. If no forced skill, focus on the next weak skill
    const targetSkill = skillNum || this.nextWeakSkill(nowMs).n;
    const skillPool = candidates.filter((q) => q.skill === targetSkill);
    const activePool = skillPool.length ? skillPool : candidates;
    const fadeState = this.skillFade(targetSkill);

    // 3. Sort unattempted first, preferring micro-drills at F1/F2 and 20-pt proofs at F3/ready
    const ranked = activePool.slice().sort((a, b) => {
      const attA = this.data.attempts[a.id];
      const attB = this.data.attempts[b.id];
      const seenA = attA ? 1 : 0;
      const seenB = attB ? 1 : 0;
      if (seenA !== seenB) return seenA - seenB;
      if (fadeState.fade === "F1" || fadeState.fade === "F2") {
        const dA = a.kind === "micro-drill" ? 0 : 1;
        const dB = b.kind === "micro-drill" ? 0 : 1;
        if (dA !== dB) return dA - dB;
      } else {
        const dA = a.kind === "micro-drill" ? 1 : 0;
        const dB = b.kind === "micro-drill" ? 1 : 0;
        if (dA !== dB) return dA - dB;
      }
      const ratioA = attA && attA.maxScore ? attA.bestScore / attA.maxScore : 0;
      const ratioB = attB && attB.maxScore ? attB.bestScore / attB.maxScore : 0;
      if (ratioA !== ratioB) return ratioA - ratioB;
      return ((attA && attA.lastAt) || 0) - ((attB && attB.lastAt) || 0);
    });
    return ranked[0] || null;
  }

  async pinToNotesSheet(patch) {
    const cleanText = String((patch && patch.text) || "").trim();
    if (!cleanText) return { path: null, added: false };
    const skill = Number(patch.skill) || 0;
    const trapId = String(patch.trapId || "").trim();
    const questionId = String(patch.questionId || "").trim();
    const res = await this.workStore.appendNotesPatch({ skill, trapId, questionId, text: cleanText });
    const exists = (this.data.notesPatches || []).some(
      (p) => p.skill === skill && p.trapId === trapId && p.questionId === questionId && p.text === cleanText
    );
    if (!exists) {
      this.data.notesPatches.push({
        id: `patch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        at: Date.now(),
        skill,
        trapId,
        questionId,
        text: cleanText,
      });
    }
    this.saveProgress();
    this.refreshAll();
    return res;
  }

  /* ----- workspace & studio launching ----- */

  async openFromHome(linktext, newLeaf) {
    const workspace = this.app.workspace;
    const rootSplit = workspace.rootSplit;
    const isReusableNoteLeaf = (l) => {
      if (!l) return false;
      if (l.pinned || (typeof l.getViewState === "function" && l.getViewState().pinned)) return false;
      if (rootSplit && typeof l.getRoot === "function" && l.getRoot() !== rootSplit) return false;
      return true;
    };
    const noteLeaf = newLeaf ? null : (workspace.getLeavesOfType("markdown") || []).find(isReusableNoteLeaf);
    const leaf = noteLeaf || workspace.getLeaf("tab");
    if (leaf && workspace.setActiveLeaf) workspace.setActiveLeaf(leaf, { focus: true });
    await workspace.openLinkText(linktext, "", false);
  }

  async activateHome() {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    if (existing.length) {
      this.app.workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = this.app.workspace.getLeaf("tab");
    if (leaf && typeof leaf.setViewState === "function") {
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    if (leaf && this.app.workspace.revealLeaf) this.app.workspace.revealLeaf(leaf);
  }

  /* ----- Math-Brain chat ----- */

  async activateChat(opts = {}) {
    const workspace = this.app.workspace;
    let leaf = (workspace.getLeavesOfType(CHAT_VIEW_TYPE) || [])[0] || null;
    if (!leaf) {
      leaf = typeof workspace.getRightLeaf === "function" ? workspace.getRightLeaf(false) : null;
      if (!leaf) leaf = workspace.getLeaf("tab");
      if (leaf && typeof leaf.setViewState === "function") {
        await leaf.setViewState({ type: CHAT_VIEW_TYPE, active: true });
      }
    }
    if (leaf && typeof workspace.revealLeaf === "function") workspace.revealLeaf(leaf);
    const view = leaf && leaf.view instanceof QedChatView ? leaf.view : null;
    if (view) {
      if (opts.context) view.pendingContext = opts.context;
      if (opts.prefill) view.setDraft(opts.prefill, !!opts.focus);
      if (opts.send) await view.submit(opts.send);
    }
    return view;
  }

  /** Context for "Ask about this note": a wikilink to the active note, or null. */
  activeNoteContext() {
    const file = this.app.workspace.getActiveFile && this.app.workspace.getActiveFile();
    if (!(file instanceof TFile)) return null;
    return { kind: "note", path: file.path, basename: file.basename };
  }

  /* ----- note cards: links from Math-Brain open as a reading card instead of a plain editor tab ----- */

  async openNoteCard(linktext, opts = {}) {
    const target = (this.brainClient && this.brainClient.settings.linkTarget) || "card";
    if (opts.newLeaf || target === "editor") return this.openFromHome(linktext, !!opts.newLeaf);
    const raw = String(linktext || "");
    const clean = raw.split("#")[0].split("|")[0].trim();
    const anchor = raw.includes("#") ? raw.split("#")[1].split("|")[0].trim() : null;
    const file = this.app.metadataCache.getFirstLinkpathDest(clean, opts.sourcePath || "");
    if (!(file instanceof TFile) || file.extension !== "md") return this.openFromHome(linktext, false);
    const workspace = this.app.workspace;
    let leaf = (workspace.getLeavesOfType(READER_VIEW_TYPE) || [])[0] || null;
    if (leaf && leaf.view instanceof QedReaderView) {
      await leaf.view.showNote(file, { anchor });
    } else {
      leaf = workspace.getLeaf("tab");
      if (leaf && typeof leaf.setViewState === "function") {
        await leaf.setViewState({ type: READER_VIEW_TYPE, active: true, state: { path: file.path, anchor } });
      }
      if (leaf && leaf.view instanceof QedReaderView && leaf.view.path !== file.path) await leaf.view.showNote(file, { anchor });
    }
    if (leaf && typeof workspace.revealLeaf === "function") workspace.revealLeaf(leaf);
    return leaf;
  }

  openSettings() {
    const setting = this.app.setting;
    if (!setting) return;
    if (typeof setting.open === "function") setting.open();
    if (typeof setting.openTabById === "function") setting.openTabById((this.manifest && this.manifest.id) || "qed-home");
  }

  async checkBrainSetup() {
    const status = await this.brainClient.checkSetup({ force: true });
    if (status.ok) new Notice(`Math-Brain is ready: Claude Code ${status.version || ""}${status.authMethod ? `, signed in via ${status.authMethod}` : ""}.`.replace(/\s+/g, " "));
    await this.activateChat();
    for (const leaf of this.app.workspace.getLeavesOfType(CHAT_VIEW_TYPE) || []) if (leaf.view instanceof QedChatView) leaf.view.drawChat();
    return status;
  }

  resetChat() {
    if (this.brainClient) this.brainClient.stop();
    this.data.chat = { sessionId: null, startedAt: null, messages: [] };
    this.saveProgress();
    for (const leaf of this.app.workspace.getLeavesOfType(CHAT_VIEW_TYPE) || []) {
      if (leaf.view instanceof QedChatView) {
        leaf.view.error = null;
        leaf.view.drawChat();
      }
    }
  }

  async _getOrCreateStudioView() {
    const existing = this.app.workspace.getLeavesOfType(STUDIO_VIEW_TYPE);
    if (existing.length) {
      this.app.workspace.revealLeaf(existing[0]);
      return existing[0].view instanceof QedStudioView ? existing[0].view : null;
    }
    const leaf = this.app.workspace.getLeaf("tab");
    if (leaf && typeof leaf.setViewState === "function") {
      await leaf.setViewState({ type: STUDIO_VIEW_TYPE, active: true });
      if (this.app.workspace.revealLeaf) this.app.workspace.revealLeaf(leaf);
      return leaf.view instanceof QedStudioView ? leaf.view : null;
    }
    return null;
  }

  async openStudio(question, opts = {}) {
    const q = question || (await this.pickSprintQuestion(opts.skill));
    if (!q) {
      new Notice("No final-scope questions available for Proof Studio.");
      return null;
    }
    const view = await this._getOrCreateStudioView();
    if (view) {
      await view.loadQuestion(q, opts);
    }
    return view;
  }

  async startSprint(forcedSkill) {
    const q = await this.pickSprintQuestion(forcedSkill);
    if (!q) {
      new Notice("No sprint question found for that skill.");
      return null;
    }
    return this.openStudio(q, { sprint: true, sprintSeconds: SPRINT_DEFAULT_SEC });
  }

  async startExamSitting(paperBasename) {
    const target = paperBasename || "Practice Final Walkthrough";
    const view = await this._getOrCreateStudioView();
    if (view) {
      await view.loadExamSitting(target);
      return view;
    }
    // Fallback if studio leaf cannot be created (e.g. minimal headless harness)
    const paperKey = /Walkthrough/i.test(target) ? "official-practice-final" : "mock-final";
    this.startSittingTimer(target, paperKey);
    return null;
  }

  startDueReviews() {
    const due = this.dueReviews();
    if (!due.length) {
      new Notice("No spaced reviews due right now.");
      return;
    }
    new DueReviewModal(this).open();
  }

  openSettingsTab() {
    const setting = this.app && this.app.setting;
    if (setting && typeof setting.open === "function") {
      setting.open();
      if (typeof setting.openTabById === "function") {
        setting.openTabById((this.manifest && this.manifest.id) || "qed-home");
      }
      return true;
    }
    return false;
  }

  markHomeDirty() {
    const activeLeaf = this.app.workspace.activeLeaf || null;
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof QedHomeView) {
        if (activeLeaf && leaf === activeLeaf) {
          leaf.view.dirty = false;
          leaf.view.renderSoon();
        } else {
          leaf.view.dirty = true;
        }
      }
    }
  }

  refreshAll() {
    const activeLeaf = this.app.workspace.activeLeaf || null;
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof QedHomeView) {
        if (!activeLeaf || leaf === activeLeaf) {
          leaf.view.dirty = false;
          leaf.view.drawHome();
        } else {
          leaf.view.dirty = true;
        }
      }
    }
    this.refreshLectureStatus();
    this.refreshDueStatus();
    if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") {
      document.querySelectorAll(".qed-chip-group").forEach((group) => this.paintChipGroup(group));
      document.querySelectorAll(".qed-chip[data-check]").forEach((chip) => this.paintChip(chip));
    }
  }

  async handleFileOpen(file) {
    if (!(file instanceof TFile) || file.extension !== "md") {
      this.refreshLectureStatus();
      return;
    }
    const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
    if (fm && fm.type === "lecture") {
      const state = this.lectureState(file.path);
      if (!state.visited) state.visited = Date.now();
    }
    // Opening a note records last-opened and visited only; never bumps retrieval activity or streak.
    if (fm && STUDY_TYPES.has(fm.type) && (fm.type !== "concept" || fm.module != null)) {
      this.data.last = { path: file.path, at: Date.now() };
      this.saveProgress();
    }
    this.markHomeDirty();
    this.refreshLectureStatus();
  }

  currentLecture() {
    // A note card is not a file view, so the active file is null while one is in front; fall back to the card's note.
    const file = this.app.workspace.getActiveFile() || this.activeReaderFile();
    if (!file) return null;
    return this.course.lectures().find((l) => l.file.path === file.path) || null;
  }

  activeReaderFile() {
    const leaves = this.app.workspace.getLeavesOfType(READER_VIEW_TYPE) || [];
    const open = leaves.map((l) => l.view).filter((v) => v instanceof QedReaderView && v.file instanceof TFile);
    if (!open.length) return null;
    const last = open.find((v) => v.file.path === this._lastReaderPath);
    return (last || open[0]).file;
  }

  async refreshLectureStatus() {
    if (!this.lectureStatus) return;
    const lecture = this.currentLecture();
    if (!lecture) {
      this.lectureStatus.hide();
      return;
    }
    const p = await this.lectureProgress(lecture);
    this.lectureStatus.show();
    this.lectureStatus.setText(`${p.mastered ? "∎" : "∀"} L${pad2(lecture.number)} · ${p.got}/${p.total} self-checks`);
    this.lectureStatus.setAttr("aria-label", "Q.E.D.: track this lecture's self-checks");
  }

  refreshDueStatus() {
    if (!this.dueStatus) return;
    const n = this.dueReviews().length;
    if (n > 0) {
      this.dueStatus.show();
      this.dueStatus.setText(`↺ ${n} due`);
      this.dueStatus.setAttr("aria-label", `Q.E.D.: ${n} spaced review item${n === 1 ? "" : "s"} due`);
    } else {
      this.dueStatus.hide();
    }
  }

  openLectureModal() {
    const lecture = this.currentLecture();
    if (lecture) new LectureModal(this, lecture).open();
  }

  /* ----- reading-view note decorations (non-destructive) ----- */

  decorateSelfChecks(el, ctx) {
    if (!el || typeof el.querySelectorAll !== "function" || !ctx || !ctx.sourcePath) return;
    const sourcePath = ctx.sourcePath;
    const fm = ctx.frontmatter || this.app.metadataCache.getCache(sourcePath)?.frontmatter;

    if (fm && fm.type === "lecture") {
      this._decorateLectureCallouts(el, sourcePath);
    }

    if (/Exam Question Bank\.md$/i.test(sourcePath)) {
      this._decorateBankHeadings(el);
    } else if (/Final Exam Micro-Drills\.md$/i.test(sourcePath)) {
      this._decorateMicroDrillHeadings(el);
    } else if (/Practice Final Walkthrough\.md$/i.test(sourcePath)) {
      this._decorateWalkthroughTwins(el);
    }
  }

  _decorateLectureCallouts(el, sourcePath) {
    el.querySelectorAll('.callout[data-callout="question"]').forEach((callout) => {
      const title = callout.querySelector(".callout-title");
      if (!title || title.querySelector(".qed-chip-group")) return;
      const match = (title.textContent || "").match(/\bQ(\d+)\./);
      if (!match) return;
      const qid = `Q${match[1]}`;
      const group = title.createSpan({ cls: "qed-chip-group" });
      group.dataset.path = sourcePath;
      group.dataset.check = qid;
      group._calloutEl = callout;
      this.paintChipGroup(group, callout);
      title.addEventListener("click", () => {
        window.setTimeout(() => this.paintChipGroup(group, callout), 30);
      });
    });
  }

  paintChipGroup(group, calloutArg) {
    const callout = calloutArg || group._calloutEl || (group.closest ? group.closest(".callout") : null);
    const collapsed = hasClass(callout, "is-collapsed");
    const path = group.dataset.path;
    const qid = group.dataset.check;
    const state = this.data.lectures[path];
    const value = state ? state.checks[qid] : undefined;
    group.empty();

    const swallow = (evt) => {
      if (evt && evt.preventDefault) evt.preventDefault();
      if (evt && evt.stopPropagation) evt.stopPropagation();
    };

    if (collapsed) {
      const openBtn = group.createEl("button", {
        cls: "qed-chip qed-chip-open",
        text: value === "got" ? "✓ Solid · open" : value === "again" ? "↺ Again · open" : "open to check",
        attr: { type: "button", "aria-label": `Open self-check ${qid} before grading` },
      });
      if (value === "got") openBtn.addClass("is-got");
      if (value === "again") openBtn.addClass("is-again");
      openBtn.addEventListener("mousedown", swallow);
      openBtn.addEventListener("click", (evt) => {
        swallow(evt);
        if (callout) {
          if (callout.removeClass) callout.removeClass("is-collapsed");
          else if (callout.classList) callout.classList.remove("is-collapsed");
          const fold = callout.querySelector ? callout.querySelector(".callout-fold") : null;
          if (fold && fold.click) fold.click();
        }
        this.paintChipGroup(group, callout);
      });
      return;
    }

    const solidBtn = group.createEl("button", {
      cls: `qed-chip qed-chip-solid${value === "got" ? " is-got" : ""}`,
      text: "✓ Solid",
      attr: { type: "button", "aria-label": `Mark self-check ${qid} as solid` },
    });
    solidBtn.addEventListener("mousedown", swallow);
    solidBtn.addEventListener("click", (evt) => {
      swallow(evt);
      this.setCheck(path, qid, value === "got" ? undefined : "got");
    });

    const againBtn = group.createEl("button", {
      cls: `qed-chip qed-chip-again${value === "again" ? " is-again" : ""}`,
      text: "↺ Again",
      attr: { type: "button", "aria-label": `Mark self-check ${qid} to review again` },
    });
    againBtn.addEventListener("mousedown", swallow);
    againBtn.addEventListener("click", (evt) => {
      swallow(evt);
      this.setCheck(path, qid, value === "again" ? undefined : "again");
    });
  }

  _decorateBankHeadings(el) {
    el.querySelectorAll("h3").forEach((h3) => {
      if (h3.querySelector(".qed-inline-prove")) return;
      const m = (h3.textContent || "").trim().match(/^Q(\d+)\./);
      if (!m) return;
      const num = Number(m[1]);
      if (OFF_FINAL_BANK.has(num)) {
        h3.createSpan({ cls: "qed-off-final-badge", text: "off final · L27" });
      }
      const btn = h3.createEl("button", {
        cls: "qed-inline-prove",
        text: "✎ Prove",
        attr: { type: "button", "aria-label": `Open Q${num} in Proof Studio` },
      });
      btn.addEventListener("click", async (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        if (evt && evt.stopPropagation) evt.stopPropagation();
        const bank = await this.course.bankQuestions();
        const q = bank.find((x) => x.num === num);
        if (q) this.openStudio(q);
      });
    });
  }

  _decorateMicroDrillHeadings(el) {
    el.querySelectorAll("h3").forEach((h3) => {
      if (h3.querySelector(".qed-inline-prove")) return;
      const m = (h3.textContent || "").trim().match(/^D(\d+)\./);
      if (!m) return;
      const num = Number(m[1]);
      const btn = h3.createEl("button", {
        cls: "qed-inline-prove",
        text: "✎ Prove",
        attr: { type: "button", "aria-label": `Open micro-drill D${num} in Proof Studio` },
      });
      btn.addEventListener("click", async (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        if (evt && evt.stopPropagation) evt.stopPropagation();
        const drills = await this.course.microDrills();
        const d = drills.find((x) => x.num === num);
        if (d) this.openStudio(d);
      });

      // An answer box under the heading, graded by Math-Brain against the drill's own rubric.
      const panel = el.createDiv({ cls: "qed-drill-feedback" });
      panel.dataset.drill = String(num);
      if (typeof h3.insertAdjacentElement === "function") h3.insertAdjacentElement("afterend", panel);
      this._paintDrillPanel(panel, num);
    });
  }

  /* ----- micro-drill answers: typed under the drill, reviewed with the Proof Studio grader ----- */

  drillWork(num) {
    const id = `MD-D${num}`;
    if (!this.data.drillWork) this.data.drillWork = {};
    if (!this.data.drillWork[id]) this.data.drillWork[id] = { draft: "", review: null, at: null, error: null };
    return this.data.drillWork[id];
  }

  _paintDrillPanel(panel, num) {
    const work = this.drillWork(num);
    const busy = !!panel._grading;
    panel.empty();
    const available = this.brainClient && this.brainClient.isAvailable();
    const ta = panel.createEl("textarea", {
      cls: "qed-drill-answer",
      attr: {
        rows: "4",
        placeholder: `Your answer to D${num}, one step per line. Write it before unfolding the skeleton or solution.`,
        "aria-label": `Your answer to micro-drill D${num}`,
      },
    });
    ta.value = work.draft || "";
    ta.addEventListener("input", () => {
      work.draft = ta.value;
      this.saveProgress();
    });
    const row = panel.createDiv({ cls: "qed-drill-row" });
    const btn = row.createEl("button", {
      cls: "qed-icon-btn qed-review-btn qed-drill-feedback-btn",
      text: busy ? "Grading…" : work.review ? "Grade again" : "Get Math-Brain feedback",
      attr: { type: "button", "aria-busy": busy ? "true" : "false", "aria-label": `Get Math-Brain feedback on D${num}` },
    });
    btn.disabled = busy;
    btn.addEventListener("click", () => this.requestDrillReview(num, panel));
    if (panel._setup && !panel._setup.ok) {
      renderSetupHelp(panel, panel._setup, { compact: true, onRecheck: () => this.requestDrillReview(num, panel), onSettings: () => this.openSettings() });
      return;
    }
    const status = row.createSpan({ cls: "qed-drill-status" });
    if (panel._gradeTick) {
      panel._gradeTick();
      panel._gradeTick = null;
    }
    if (!available) status.setText("Needs Obsidian on the desktop with Claude Code installed.");
    else if (busy) panel._gradeTick = this.brainClient.startGradeTicker(status);
    else if (work.review) status.setText(`Math-Brain: ${work.review.score}/${work.review.maxScore} · ${new Date(work.at || Date.now()).toLocaleString()}`);
    else status.setText("Graded against this drill's rubric; the score is recomputed from the course split.");
    if (work.review || work.draft) {
      const clear = row.createEl("button", { cls: "qed-icon-btn qed-drill-clear", text: "Clear", attr: { type: "button", "aria-label": `Clear your D${num} answer and review` } });
      clear.addEventListener("click", () => {
        this.data.drillWork[`MD-D${num}`] = { draft: "", review: null, at: null, error: null };
        this.saveProgress();
        this._paintDrillPanel(panel, num);
      });
    }
    if (work.error && !busy) panel.createDiv({ cls: "qed-chat-error", attr: { role: "alert" }, text: work.error });
    if (work.review && !busy) {
      const card = panel.createDiv({ cls: "qed-review qed-drill-review" });
      const body = card.createDiv({ cls: "qed-review-body" });
      const drillsPath = this.course.findNote("Final Exam Micro-Drills");
      renderMarkdown(this.app, this.brainClient.reviewMarkdown(work.review), body, drillsPath ? drillsPath.path : "", this).then(() =>
        bindInternalLinks(body, (href, nl) => this.openNoteCard(href, { newLeaf: nl }))
      );
    }
  }

  async requestDrillReview(num, panel) {
    const work = this.drillWork(num);
    const lines = String(work.draft || "").split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) {
      new Notice(`Type your answer to D${num} first.`);
      return null;
    }
    if (panel._grading) return null;
    panel._setup = await this.brainClient.checkSetup({ force: !!panel._setup });
    if (!panel._setup.ok) {
      this._paintDrillPanel(panel, num);
      return null;
    }
    const drills = await this.course.microDrills();
    const d = drills.find((x) => x.num === num);
    if (!d) {
      new Notice(`Micro-drill D${num} not found in the note.`);
      return null;
    }
    panel._grading = true;
    work.error = null;
    this._paintDrillPanel(panel, num);
    try {
      const rubric = RUBRICS[d.rubricId] || RUBRICS["non-induction-proof"];
      work.review = await this.brainClient.grade({
        id: d.id,
        title: d.heading,
        skill: d.skill,
        prompt: d.prompt,
        solution: d.solution,
        provenance: d.provenance,
        sourcePath: d.sourcePath,
        rubric,
        maxScore: d.maxScore || rubric.maxPoints,
        answerLines: lines,
        mode: "typed",
        fade: "F3",
        focus: d.reviewFocus,
      });
      work.at = Date.now();
    } catch (err) {
      work.error = (err && err.message) || String(err);
      if (this.brainClient.noteRuntimeError(err)) panel._setup = this.brainClient.setup;
    }
    panel._grading = false;
    this.saveProgress();
    this._paintDrillPanel(panel, num);
    return work.review;
  }

  _decorateWalkthroughTwins(el) {
    el.querySelectorAll('.callout[data-callout="question"]').forEach((callout) => {
      const title = callout.querySelector(".callout-title");
      if (!title || title.querySelector(".qed-inline-prove")) return;
      const txt = title.textContent || "";
      if (!/Exam twin:/i.test(txt)) return;
      const btn = title.createEl("button", {
        cls: "qed-inline-prove",
        text: "✎ Prove",
        attr: { type: "button", "aria-label": "Open exam twin in Proof Studio" },
      });
      const swallow = (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        if (evt && evt.stopPropagation) evt.stopPropagation();
      };
      btn.addEventListener("mousedown", swallow);
      btn.addEventListener("click", async (evt) => {
        swallow(evt);
        const twins = await this.course.examTwins();
        const clean = txt.replace(/Exam twin:/i, "").replace(/✎ Prove/g, "").trim().slice(0, 28).toLowerCase();
        const match = twins.find((t) => t.prompt.toLowerCase().includes(clean)) || twins[0];
        if (match) this.openStudio(match);
      });
    });
  }

  paintChip(chip) {
    const state = this.data.lectures[chip.dataset.path];
    const value = state ? state.checks[chip.dataset.check] : undefined;
    chip.removeClass("is-got", "is-again");
    if (value === "got") {
      chip.addClass("is-got");
      chip.setText("✓ got it");
    } else if (value === "again") {
      chip.addClass("is-again");
      chip.setText("↺ again");
    } else {
      chip.setText("○ mark");
    }
    chip.setAttr("aria-label", "Cycle: got it, review again, unmarked");
  }

  /* ----- quiz ----- */

  async quizPool(filter) {
    const lectures = this.course.lectures().filter((l) => (!filter ? true : filter(l)));
    const lists = await Promise.all(
      lectures.map(async (lecture) => {
        const state = this.data.lectures[lecture.file.path] || { visited: 0, checks: {} };
        const checks = await this.course.selfChecks(lecture.file);
        return checks.map((check) => ({ lecture, check, mark: state.checks[check.id], visited: !!state.visited }));
      })
    );
    return lists.flat();
  }

  async startQuiz(filter, label) {
    const effectiveFilter = filter || ((l) => !OFF_FINAL.has(l.number));
    const pool = await this.quizPool(effectiveFilter);
    if (!pool.length) {
      new Notice("No self-check questions found for that scope.");
      return;
    }
    new QuizModal(this, pool, label || "Final scope").open();
  }

  /* ----- practice-final timer (safe modal + pause/resume) ----- */

  startSittingTimer(paper, paperKey) {
    const minutes = Number(this.data.settings.practiceMinutes) || 150;
    const now = Date.now();
    this.data.timer = {
      paper: paper || "Practice Final Exam",
      paperKey: paperKey || (/Walkthrough/i.test(paper || "") ? "official-practice-final" : "mock-final"),
      endsAt: now + minutes * 60 * 1000,
      minutes,
      startedAt: now,
      pausedLeftMs: null,
    };
    this.saveProgress();
    this.tickTimer();
    this.ensureTimerInterval();
  }

  async startPracticeFinal(paper) {
    return this.startExamSitting(paper || "Practice Final Exam");
  }

  pauseTimer() {
    if (!this.data.timer || this.data.timer.pausedLeftMs != null) return;
    const left = Math.max(0, this.data.timer.endsAt - Date.now());
    this.data.timer.pausedLeftMs = left;
    this.saveProgress();
    this.stopTimerInterval();
    this.tickTimer();
  }

  resumeTimer() {
    if (!this.data.timer || this.data.timer.pausedLeftMs == null) return;
    this.data.timer.endsAt = Date.now() + this.data.timer.pausedLeftMs;
    this.data.timer.pausedLeftMs = null;
    this.saveProgress();
    this.tickTimer();
    this.ensureTimerInterval();
  }

  stopTimer(announce) {
    if (!this.data.timer) return;
    const paperName = this.data.timer.paper || "Practice final";
    this.data.timer = null;
    this.saveProgress();
    this.stopTimerInterval();
    this.tickTimer();
    if (announce) new Notice(`Timer stopped (${paperName}).`);
  }

  ensureTimerInterval() {
    if (this.data.timer && this.data.timer.pausedLeftMs == null) {
      if (!this.timerIntervalHandle) {
        this.timerIntervalHandle = window.setInterval(() => this.tickTimer(), 1000);
        if (typeof this.registerInterval === "function") this.registerInterval(this.timerIntervalHandle);
      }
    } else {
      this.stopTimerInterval();
    }
  }

  stopTimerInterval() {
    if (this.timerIntervalHandle) {
      if (typeof window.clearInterval === "function") window.clearInterval(this.timerIntervalHandle);
      this.timerIntervalHandle = null;
    }
  }

  tickTimer() {
    if (!this.timerStatus) return;
    const t = this.data.timer;
    if (t) {
      const paperName = t.paper || "Practice Final";
      if (t.pausedLeftMs != null) {
        this.timerStatus.show();
        this.timerStatus.setText(`⏸ ${formatDuration(t.pausedLeftMs)}`);
        this.timerStatus.addClass("is-paused");
        this.timerStatus.toggleClass("is-urgent", t.pausedLeftMs < 10 * 60 * 1000);
        this.timerStatus.setAttr("aria-label", `${paperName} timer paused — click to resume or manage`);
        return;
      }
      const left = t.endsAt - Date.now();
      if (left <= 0) {
        this.data.timer = null;
        this.saveProgress();
        this.stopTimerInterval();
        new Notice(`⏱ Time! Pens down on ${paperName}. Grade it with the Hendrix rubric.`, 0);
      } else {
        this.timerStatus.show();
        this.timerStatus.removeClass("is-paused");
        this.timerStatus.setText(`⏱ ${formatDuration(left)}`);
        this.timerStatus.toggleClass("is-urgent", left < 10 * 60 * 1000);
        this.timerStatus.setAttr("aria-label", `${paperName} — click to pause, resume sitting, or stop`);
        return;
      }
    }
    this.timerStatus.removeClass("is-paused", "is-urgent");
    this.timerStatus.hide();
  }

  /* ----- commands ----- */

  addCommands() {
    this.addCommand({ id: "open-home", name: "Open home", callback: () => this.activateHome() });
    this.addCommand({ id: "quiz-me", name: "Quiz me (final scope)", callback: () => this.startQuiz(null) });
    this.addCommand({
      id: "quiz-me-module",
      name: "Quiz me on this lecture's module",
      checkCallback: (checking) => {
        const lecture = this.currentLecture();
        if (!lecture) return false;
        if (!checking) this.startQuiz((l) => l.module === lecture.module, `Module ${lecture.module}`);
        return true;
      },
    });
    this.addCommand({
      id: "track-lecture",
      name: "Track this lecture's self-checks",
      checkCallback: (checking) => {
        if (!this.currentLecture()) return false;
        if (!checking) this.openLectureModal();
        return true;
      },
    });
    this.addCommand({
      id: "toggle-mastered",
      name: "Mark this lecture mastered / not mastered",
      checkCallback: (checking) => {
        const lecture = this.currentLecture();
        if (!lecture) return false;
        if (!checking) {
          const on = this.toggleMastered(lecture.file.path);
          new Notice(on ? `${lecture.title}: mastered ∎` : `${lecture.title}: back in progress`);
        }
        return true;
      },
    });
    this.addCommand({
      id: "practice-final",
      name: "Start blind sitting: brain-authored mock final",
      callback: () => this.startExamSitting("Practice Final Exam"),
    });
    this.addCommand({
      id: "official-practice-final",
      name: "Start blind sitting: official practice final",
      callback: () => this.startExamSitting("Practice Final Walkthrough"),
    });
    this.addCommand({ id: "stop-timer", name: "Stop practice-final timer", callback: () => this.stopTimer(true) });
    this.addCommand({
      id: "open-proof-studio",
      name: "Open Proof Studio",
      callback: () => this.openStudio(null),
    });
    this.addCommand({
      id: "start-30m-sprint",
      name: "Start 30-minute proof sprint",
      callback: () => this.startSprint(null),
    });
    this.addCommand({
      id: "start-due-reviews",
      name: "Clear due spaced reviews",
      callback: () => this.startDueReviews(),
    });
    this.addCommand({
      id: "open-micro-drills",
      name: "Open Final Exam Micro-Drills",
      callback: () => this.openFromHome("Final Exam Micro-Drills"),
    });
    this.addCommand({ id: "ask-brain", name: "Ask Math-Brain", callback: () => this.activateChat({ focus: true }) });
    this.addCommand({ id: "check-brain-setup", name: "Check Math-Brain setup (Claude Code)", callback: () => this.checkBrainSetup() });
    this.addCommand({
      id: "open-note-card",
      name: "Open this note as a card",
      checkCallback: (checking) => {
        const ctx = this.activeNoteContext();
        if (!ctx) return false;
        if (!checking) this.openNoteCard(ctx.basename, { sourcePath: ctx.path });
        return true;
      },
    });
    this.addCommand({
      id: "ask-brain-note",
      name: "Ask Math-Brain about this note",
      checkCallback: (checking) => {
        const ctx = this.activeNoteContext();
        if (!ctx) return false;
        if (!checking) {
          this.activateChat({
            context: ctx,
            prefill: `Explain [[${ctx.basename}]]: the big idea, the formal definition, one worked example and the trap to avoid.`,
            focus: true,
          });
        }
        return true;
      },
    });
  }
}

/* ---------- proof studio & blind exam sitting view ---------- */

class QedStudioView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.viewMode = "single";
    this.phase = "compose";
    this.question = null;
    this.fade = "F2";
    this.inputMode = "typed";
    this.draftText = "";
    this.slotValues = {};
    this.f1SelfExplain = "";
    this.paperReceipt = { method: "", opening: "", finalAns: "" };
    this.scanPath = null;
    this.confidence = "";
    this.usedHint = false;
    this.sprintSecLeft = null;
    this.clockHidden = false;
    this.startedAt = Date.now();
    this.elapsedSec = 0;
    this.committedLines = Object.freeze([]);
    this.committedMode = "typed";
    this.checkedRubric = new Set();
    this.allEquivalent = false;
    this.firstDivergenceLine = 0;
    this.divergenceNote = "";
    this.selectedTrap = "";
    this.lastSavedPath = null;
    this.sitting = null;
    this._activeTextarea = null;
    this._sprintInterval = null;
  }

  getViewType() {
    return STUDIO_VIEW_TYPE;
  }

  getDisplayText() {
    if (this.viewMode === "sitting" && this.sitting) {
      return `Sitting · ${this.sitting.paper}`;
    }
    return "Q.E.D. Proof Studio";
  }

  getIcon() {
    return "pen-tool";
  }

  async onOpen() {
    if (!this.question && !this.sitting) {
      const q = await this.plugin.pickSprintQuestion(null);
      if (q) await this.loadQuestion(q);
      else await this.render();
    } else {
      await this.render();
    }
  }

  async onClose() {
    this._stopSprintInterval();
    this.contentEl.empty();
  }

  _stopSprintInterval() {
    if (this._sprintInterval) {
      if (typeof window.clearInterval === "function") window.clearInterval(this._sprintInterval);
      this._sprintInterval = null;
    }
  }

  _startSprintInterval() {
    this._stopSprintInterval();
    if (this.sprintSecLeft == null || this.phase !== "compose") return;
    this._sprintInterval = window.setInterval(() => {
      if (this.sprintSecLeft > 0) {
        this.sprintSecLeft--;
        if (this._sprintClockEl) this._sprintClockEl.setText(formatMmSs(this.sprintSecLeft));
      } else {
        this._stopSprintInterval();
        new Notice("⏱ 30-minute sprint complete — commit and grade your proof.");
      }
    }, 1000);
    if (typeof this.registerInterval === "function") this.registerInterval(this._sprintInterval);
  }

  async loadQuestion(question, opts = {}) {
    const q = question || (await this.plugin.pickSprintQuestion(opts.skill));
    if (!q) return false;
    this._stopSprintInterval();
    this.viewMode = "single";
    this.sitting = null;
    this.phase = "compose";
    this.question = q;
    const sf = q.skill >= 1 && q.skill <= 7 ? this.plugin.skillFade(q.skill) : { fade: "F2" };
    if (opts.fade && ["F1", "F2", "F3"].includes(opts.fade)) {
      this.fade = opts.fade;
    } else if (opts.sprint || q.kind === "paper") {
      this.fade = "F3";
    } else {
      this.fade = sf.fade === "ready" || sf.fade === "F3" ? "F3" : "F2";
    }
    this.inputMode = opts.inputMode === "paper" || opts.mode === "paper" ? "paper" : "typed";
    this.draftText = "";
    this.slotValues = {};
    this.f1SelfExplain = "";
    this.paperReceipt = { method: "", opening: "", finalAns: "" };
    this.scanPath = null;
    this.confidence = "";
    this.usedHint = false;
    this.sprintSecLeft = opts.sprint ? Number(opts.sprintSeconds) || SPRINT_DEFAULT_SEC : null;
    this.clockHidden = false;
    this.startedAt = Date.now();
    this.elapsedSec = 0;
    this.committedLines = Object.freeze([]);
    this.committedMode = "typed";
    this.checkedRubric = new Set();
    this.allEquivalent = false;
    this.firstDivergenceLine = 0;
    this.divergenceNote = "";
    this.selectedTrap = "";
    this.lastSavedPath = null;
    this.brainReview = null;
    this.grading = false;
    if (this.sprintSecLeft != null) this._startSprintInterval();
    await this.render();
    return true;
  }

  async loadExamSitting(paperBasename, opts = {}) {
    const paper = paperBasename || "Practice Final Walkthrough";
    const questions = await this.plugin.course.practicePaperQuestions(paper);
    if (!questions.length) {
      new Notice(`Could not parse questions from ${paper}.`);
      return false;
    }
    const paperKey = /Walkthrough/i.test(paper) ? "official-practice-final" : "mock-final";
    this._stopSprintInterval();
    this.viewMode = "sitting";

    const saved = !opts.fresh && this.plugin.data.activeSitting && this.plugin.data.activeSitting.paperKey === paperKey
      ? this.plugin.data.activeSitting
      : null;

    const entries = questions.map((q, idx) => {
      const prev = saved && saved.entries && saved.entries[idx];
      return {
        questionId: q.id,
        draftText: (prev && prev.draftText) || "",
        slotValues: (prev && prev.slotValues) || {},
        inputMode: (prev && prev.inputMode) || "typed",
        paperReceipt: Object.assign({ method: "", opening: "", finalAns: "" }, (prev && prev.paperReceipt) || {}),
        scanPath: (prev && prev.scanPath) || null,
        confidence: (prev && prev.confidence) || "",
        elapsedMs: (prev && prev.elapsedMs) || 0,
        elapsedSec: (prev && prev.elapsedSec) || 0,
        committedLines: Object.freeze(Array.isArray(prev && prev.committedLines) ? prev.committedLines.slice() : []),
        committedMode: (prev && prev.committedMode) || "typed",
        checkedRubric: new Set((prev && prev.checkedRubric) || []),
        allEquivalent: !!(prev && prev.allEquivalent),
        firstDivergenceLine: (prev && prev.firstDivergenceLine) || 0,
        divergenceNote: (prev && prev.divergenceNote) || "",
        selectedTrap: (prev && prev.selectedTrap) || "",
        graded: !!(prev && prev.graded),
        score: (prev && prev.score) || 0,
        maxScore: q.maxScore || 20,
        overconfident: !!(prev && prev.overconfident),
        usedHint: false,
      };
    });

    const sittingQuestions = questions.map((q, idx) =>
      Object.assign({}, q, {
        elapsedMs: (entries[idx] && entries[idx].elapsedMs) || 0,
        elapsedSec: (entries[idx] && entries[idx].elapsedSec) || 0,
      })
    );

    this.sitting = {
      paper,
      paperKey,
      questions: sittingQuestions,
      currentIdx: saved ? Math.min(saved.currentIdx || 0, questions.length - 1) : 0,
      entries,
      laps: entries,
      activeStartedAt: Date.now(),
      pensDownAt: (saved && saved.pensDownAt) || null,
      report: null,
    };

    this.phase = this.sitting.pensDownAt ? "grade" : "compose";
    this.fade = "F3";
    this._loadSittingEntry(this.sitting.currentIdx);

    if (!this.sitting.pensDownAt && (!this.plugin.data.timer || this.plugin.data.timer.paperKey !== paperKey)) {
      this.plugin.startSittingTimer(paper, paperKey);
    }
    this._persistSitting();
    await this.render();
    return true;
  }

  _loadSittingEntry(idx) {
    if (!this.sitting) return;
    const entry = this.sitting.entries[idx];
    this.question = this.sitting.questions[idx];
    this.brainReview = null;
    this.grading = false;
    this.fade = "F3";
    this.inputMode = entry.inputMode || "typed";
    this.draftText = entry.draftText || "";
    this.slotValues = Object.assign({}, entry.slotValues || {});
    this.paperReceipt = Object.assign({ method: "", opening: "", finalAns: "" }, entry.paperReceipt || {});
    this.scanPath = entry.scanPath || null;
    this.confidence = entry.confidence || "";
    this.usedHint = false;
    this.elapsedSec = entry.elapsedSec || 0;
    this.committedLines = entry.committedLines || Object.freeze([]);
    this.committedMode = entry.committedMode || "typed";
    this.checkedRubric = new Set(entry.checkedRubric || []);
    this.allEquivalent = !!entry.allEquivalent;
    this.firstDivergenceLine = entry.firstDivergenceLine || 0;
    this.divergenceNote = entry.divergenceNote || "";
    this.selectedTrap = entry.selectedTrap || "";
  }

  _saveSittingEntry(idx, flushLap) {
    if (!this.sitting || !this.sitting.entries[idx]) return;
    const entry = this.sitting.entries[idx];
    if (flushLap && this.phase === "compose" && this.sitting.activeStartedAt) {
      const delta = Math.max(0, Date.now() - this.sitting.activeStartedAt);
      entry.elapsedMs = (entry.elapsedMs || 0) + delta;
      entry.elapsedSec = Math.round(entry.elapsedMs / 1000);
      this.sitting.activeStartedAt = Date.now();
    }
    if (this.sitting.questions[idx]) {
      this.sitting.questions[idx].elapsedMs = entry.elapsedMs || 0;
      this.sitting.questions[idx].elapsedSec = entry.elapsedSec || 0;
    }
    entry.inputMode = this.inputMode;
    entry.draftText = this.draftText;
    entry.slotValues = Object.assign({}, this.slotValues);
    entry.paperReceipt = Object.assign({}, this.paperReceipt);
    entry.scanPath = this.scanPath;
    entry.confidence = this.confidence;
    entry.committedLines = this.committedLines;
    entry.committedMode = this.committedMode;
    entry.checkedRubric = new Set(this.checkedRubric);
    entry.allEquivalent = this.allEquivalent;
    entry.firstDivergenceLine = this.firstDivergenceLine;
    entry.divergenceNote = this.divergenceNote;
    entry.selectedTrap = this.selectedTrap;
    this.elapsedSec = entry.elapsedSec;
  }

  _persistSitting() {
    if (!this.sitting) return;
    this.plugin.data.activeSitting = {
      paper: this.sitting.paper,
      paperKey: this.sitting.paperKey,
      currentIdx: this.sitting.currentIdx,
      pensDownAt: this.sitting.pensDownAt,
      entries: this.sitting.entries.map((e) => ({
        questionId: e.questionId,
        draftText: e.draftText,
        slotValues: e.slotValues,
        inputMode: e.inputMode,
        paperReceipt: e.paperReceipt,
        scanPath: e.scanPath,
        confidence: e.confidence,
        elapsedMs: e.elapsedMs,
        elapsedSec: e.elapsedSec,
        committedLines: [...(e.committedLines || [])],
        committedMode: e.committedMode,
        checkedRubric: [...(e.checkedRubric || [])],
        allEquivalent: e.allEquivalent,
        firstDivergenceLine: e.firstDivergenceLine,
        divergenceNote: e.divergenceNote,
        selectedTrap: e.selectedTrap,
        graded: e.graded,
        score: e.score,
        maxScore: e.maxScore,
        overconfident: e.overconfident,
      })),
    };
    this.plugin.saveProgress();
  }

  switchSittingQuestion(nextIdx) {
    if (!this.sitting || nextIdx < 0 || nextIdx >= this.sitting.questions.length) return;
    this._saveSittingEntry(this.sitting.currentIdx, this.phase === "compose");
    this.sitting.currentIdx = nextIdx;
    this.sitting.activeStartedAt = Date.now();
    this._loadSittingEntry(nextIdx);
    this._persistSitting();
    this.render();
  }

  _collectTypedLines() {
    const out = [];
    const rubricId = (this.question && this.question.rubricId) || "non-induction-proof";
    const slots = SCAFFOLD_TEMPLATES[rubricId] || [];
    for (const slot of slots) {
      const val = String((this.slotValues && this.slotValues[slot.id]) || "");
      for (const line of val.split("\n")) {
        if (line.trim()) out.push(line.trim());
      }
    }
    if (this.draftText) {
      for (const line of String(this.draftText).split("\n")) {
        if (line.trim()) out.push(line.trim());
      }
    }
    return out;
  }

  canCommit() {
    if (this.phase !== "compose" || !this.question) return false;
    if (!["guessing", "shaky", "solid"].includes(this.confidence)) return false;
    if (this.scanPath) return true;
    if (receiptComplete(this.paperReceipt)) return true;
    return this._collectTypedLines().length >= 2;
  }

  commitAttempt() {
    if (!this.canCommit()) return false;
    const typedLines = this._collectTypedLines();
    let lines;
    if (this.scanPath && (this.inputMode === "paper" || typedLines.length < 2)) {
      this.committedMode = "paper-photo";
      const rLines = receiptLines(this.paperReceipt);
      lines = rLines.length >= 3
        ? [`Method: ${rLines[0]}`, `Opening move: ${rLines[1]}`, `Final answer: ${rLines[2]}`]
        : [`[Paper scan: ${this.scanPath}]`];
    } else if (receiptComplete(this.paperReceipt) && (this.inputMode === "paper" || typedLines.length < 2)) {
      this.committedMode = "paper-receipt";
      const rLines = receiptLines(this.paperReceipt);
      lines = [`Method: ${rLines[0]}`, `Opening move: ${rLines[1]}`, `Final answer: ${rLines[2]}`];
    } else {
      this.committedMode = "typed";
      lines = typedLines;
    }

    this.committedLines = Object.freeze(lines.slice());
    this.elapsedSec = Math.max(1, Math.round((Date.now() - (this.startedAt || Date.now())) / 1000));
    this.phase = "grade";
    this.checkedRubric = new Set();
    this.allEquivalent = false;
    this.firstDivergenceLine = 0;
    this.divergenceNote = "";
    this.selectedTrap = "";
    this._stopSprintInterval();
    this.render();
    return true;
  }

  pensDown() {
    if (this.viewMode !== "sitting" || !this.sitting) return false;
    this._saveSittingEntry(this.sitting.currentIdx, true);
    for (let i = 0; i < this.sitting.entries.length; i++) {
      const e = this.sitting.entries[i];
      const typed = String(e.draftText || "")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      if (e.scanPath && (e.inputMode === "paper" || typed.length < 2)) {
        e.committedMode = "paper-photo";
        const rLines = receiptLines(e.paperReceipt);
        e.committedLines = Object.freeze(
          rLines.length >= 3
            ? [`Method: ${rLines[0]}`, `Opening move: ${rLines[1]}`, `Final answer: ${rLines[2]}`]
            : [`[Paper scan: ${e.scanPath}]`]
        );
      } else if (receiptComplete(e.paperReceipt) && (e.inputMode === "paper" || typed.length < 2)) {
        e.committedMode = "paper-receipt";
        const rLines = receiptLines(e.paperReceipt);
        e.committedLines = Object.freeze([`Method: ${rLines[0]}`, `Opening move: ${rLines[1]}`, `Final answer: ${rLines[2]}`]);
      } else if (typed.length) {
        e.committedMode = "typed";
        e.committedLines = Object.freeze(typed);
      } else {
        e.committedMode = "typed";
        e.committedLines = Object.freeze(["(No work entered before Pens Down)"]);
      }
      if (!e.confidence) e.confidence = "shaky";
    }
    this.sitting.pensDownAt = Date.now();
    this.phase = "grade";
    this.sitting.currentIdx = 0;
    this._loadSittingEntry(0);
    this.plugin.stopTimer(false);
    this._persistSitting();
    this.render();
    return true;
  }

  computeScore() {
    const rubricId = (this.question && this.question.rubricId) || "non-induction-proof";
    const targetMax = (this.question && this.question.maxScore) || 20;
    return computeRubricScore(rubricId, this.checkedRubric, targetMax);
  }

  canSaveGrade() {
    if (this.phase !== "grade" || !this.question) return false;
    if (this.allEquivalent) return true;
    return Number(this.firstDivergenceLine) >= 1 && String(this.divergenceNote || "").trim().length >= 5;
  }

  async saveGrade() {
    if (!this.canSaveGrade()) return null;
    const res = this.computeScore();
    const confidence = this.confidence || "shaky";
    const overconfident = confidence === "solid" && res.maxScore > 0 && res.score / res.maxScore < 0.8;
    const now = Date.now();
    const q = this.question;
    const fadeLevel = this.viewMode === "sitting" ? "F3" : this.fade;

    const record = {
      questionId: q.id,
      title: q.title,
      sourceBasename: q.sourceBasename || "Exam Question Bank",
      sourceHeading: q.heading || "",
      skill: Number(q.skill) || 0,
      fade: fadeLevel,
      mode: this.committedMode || "typed",
      rubricId: q.rubricId || "non-induction-proof",
      confidence,
      score: res.score,
      maxScore: res.maxScore,
      structureFull: res.structureFull,
      overconfident,
      usedHint: !!this.usedHint,
      elapsedSec: this.elapsedSec || 0,
      firstDivergenceLine: this.allEquivalent ? 0 : Number(this.firstDivergenceLine),
      allEquivalent: !!this.allEquivalent,
      divergenceNote: String(this.divergenceNote || "").trim(),
      misconception: this.selectedTrap || "",
      committedLines: [...(this.committedLines || [])],
      scanPath: this.scanPath || null,
      provenance: q.provenance || "unofficial",
      rubricBreakdown: res,
      brainReview: this.brainReview || null,
      at: now,
    };

    const attemptPath = await this.plugin.workStore.saveAttempt(record);

    const prev = this.plugin.data.attempts[record.questionId];
    this.plugin.data.attempts[record.questionId] = {
      count: (prev ? prev.count : 0) + 1,
      bestScore: prev ? Math.max(prev.bestScore, record.score) : record.score,
      maxScore: record.maxScore,
      lastScore: record.score,
      lastFade: record.fade,
      lastMode: record.mode,
      lastConfidence: record.confidence,
      overconfident: record.overconfident,
      usedHint: record.usedHint,
      elapsedSec: record.elapsedSec,
      firstDivergenceLine: record.firstDivergenceLine,
      misconception: record.misconception,
      skill: record.skill,
      lastAt: now,
      lastPath: attemptPath || (prev ? prev.lastPath : null),
    };

    this.plugin.data.attemptLog.push({
      questionId: record.questionId,
      skill: record.skill,
      fade: record.fade,
      score: record.score,
      maxScore: record.maxScore,
      usedHint: record.usedHint,
      overconfident: record.overconfident,
      elapsedSec: record.elapsedSec,
      misconception: record.misconception,
      at: now,
    });
    if (this.plugin.data.attemptLog.length > 200) {
      this.plugin.data.attemptLog = this.plugin.data.attemptLog.slice(-200);
    }

    if (record.skill >= 1 && record.skill <= 7) {
      this.plugin.updateSkillFade(record.skill, {
        fade: record.fade,
        score: record.score,
        maxScore: record.maxScore,
        structureFull: res.structureFull,
        usedHint: record.usedHint,
      });
    }

    const passed = res.maxScore > 0 && res.score / res.maxScore >= 0.8 && !record.usedHint && !record.overconfident;
    this.plugin.scheduleReview(
      `drill:${record.questionId}`,
      { kind: "drill", key: record.questionId, skill: record.skill, offFinal: !!q.offFinal },
      passed,
      now
    );

    this.plugin.bumpActivity();
    this.plugin.saveProgress();

    if (this.viewMode === "sitting" && this.sitting) {
      const idx = this.sitting.currentIdx;
      this._saveSittingEntry(idx, false);
      const entry = this.sitting.entries[idx];
      entry.graded = true;
      entry.score = record.score;
      entry.maxScore = record.maxScore;
      entry.overconfident = record.overconfident;
      this._persistSitting();

      const nextUngraded = this.sitting.entries.findIndex((e) => !e.graded);
      if (nextUngraded >= 0) {
        this.sitting.currentIdx = nextUngraded;
        this._loadSittingEntry(nextUngraded);
        this.plugin.refreshAll();
        await this.render();
        return { record, path: attemptPath, report: null };
      }
      const report = await this.finishExamReport();
      return { record, path: attemptPath, report };
    }

    this.lastSavedPath = attemptPath;
    this.plugin.refreshAll();
    new Notice(`Saved ${record.questionId}: ${record.score}/${record.maxScore}`);
    await this.render();
    return { record, path: attemptPath };
  }

  async finishExamReport() {
    if (!this.sitting) return null;
    const totalScore = this.sitting.entries.reduce((s, e) => s + (Number(e.score) || 0), 0);
    const elapsedSec = this.sitting.entries.reduce((s, e) => s + (Number(e.elapsedSec) || 0), 0);
    const report = {
      id: `exam-${Date.now()}`,
      paper: this.sitting.paper,
      paperKey: this.sitting.paperKey,
      at: Date.now(),
      elapsedSec,
      totalScore,
      maxScore: 100,
      questions: this.sitting.questions.map((q, i) => {
        const e = this.sitting.entries[i];
        return {
          qNum: q.qNum || i + 1,
          questionId: q.id,
          skill: q.skill,
          score: Number(e.score) || 0,
          maxScore: q.maxScore || 20,
          elapsedSec: Number(e.elapsedSec) || 0,
          misconception: e.selectedTrap || "",
          firstDivergenceLine: e.allEquivalent ? 0 : Number(e.firstDivergenceLine) || 0,
          divergenceNote: e.divergenceNote || "",
          committedLines: [...(e.committedLines || [])],
          scanPath: e.scanPath || null,
        };
      }),
    };
    const reportPath = await this.plugin.workStore.saveExamReport(report);
    report.path = reportPath;
    this.plugin.data.papers.push({
      id: report.id,
      paper: report.paper,
      paperKey: report.paperKey,
      at: report.at,
      elapsedSec: report.elapsedSec,
      totalScore: report.totalScore,
      maxScore: 100,
      questions: report.questions.map(({ qNum, questionId, skill, score, maxScore, elapsedSec: sec, misconception }) => ({
        qNum,
        questionId,
        skill,
        score,
        maxScore,
        elapsedSec: sec,
        misconception,
      })),
      path: reportPath,
    });
    this.plugin.data.activeSitting = null;
    this.sitting.report = report;
    this.phase = "report";
    this.plugin.saveProgress();
    this.plugin.refreshAll();
    new Notice(`Exam sitting complete: ${totalScore}/100 saved.`);
    await this.render();
    return report;
  }

  /* ----- studio rendering (builds interactive DOM synchronously, then renders Markdown) ----- */

  async render() {
    if (this.renderChild) this.removeChild(this.renderChild);
    this.renderChild = this.addChild(new Component());

    this.contentEl.empty();
    this.contentEl.addClass("qed-studio-container");
    const root = this.contentEl.createDiv({ cls: "qed-studio" });
    const mdTasks = [];

    if (this.viewMode === "sitting" && this.sitting) {
      this._renderSittingBar(root);
    }

    if (this.phase === "report" && this.sitting && this.sitting.report) {
      this._renderExamReport(root, this.sitting.report);
      return;
    }

    if (!this.question) {
      const empty = root.createDiv({ cls: "qed-panel" });
      empty.createDiv({ cls: "qed-panel-title", text: "Q.E.D. Proof Studio" });
      empty.createDiv({ cls: "qed-muted", text: "Pick a skill from Q.E.D. Home or launch a 30-minute sprint to begin." });
      const btn = empty.createEl("button", { cls: "qed-commit-btn", text: "Pick weakest skill question", attr: { type: "button" } });
      btn.addEventListener("click", () => this.loadQuestion(null));
      return;
    }

    this._renderHeader(root);

    const promptCard = root.createDiv({ cls: "qed-panel qed-studio-prompt" });
    promptCard.createDiv({ cls: "qed-panel-head" }).createSpan({ cls: "qed-panel-title", text: "Problem" });
    const promptBody = promptCard.createDiv({ cls: "qed-studio-prompt-body" });
    mdTasks.push(
      renderMarkdown(this.app, this.question.prompt || "", promptBody, this.question.sourcePath || "", this.renderChild).then(() =>
        bindInternalLinks(promptBody, (href, nl) => this.plugin.openNoteCard(href, { newLeaf: nl }))
      )
    );

    if (this.phase === "compose") {
      this._renderCompose(root, mdTasks);
    } else if (this.phase === "grade") {
      this._renderGrade(root, mdTasks);
    }

    await Promise.all(mdTasks);
  }

  _renderSittingBar(root) {
    const bar = root.createDiv({ cls: "qed-sitting-bar" });
    const tabs = bar.createDiv({ cls: "qed-sitting-tabs" });
    this.sitting.questions.forEach((q, idx) => {
      const entry = this.sitting.entries[idx];
      const hasWork =
        this.phase === "compose"
          ? !!(String(entry.draftText || "").trim() || entry.scanPath || receiptComplete(entry.paperReceipt))
          : !!entry.graded;
      const tab = tabs.createEl("button", {
        cls: `qed-sitting-tab${idx === this.sitting.currentIdx ? " is-active" : ""}${hasWork ? " is-done" : ""}`,
        text: `Q${q.qNum || idx + 1} · ${this.phase === "grade" && entry.graded ? `${entry.score}/${entry.maxScore}` : formatMmSs(entry.elapsedSec)}`,
        attr: { type: "button", "aria-label": `Switch to question ${q.qNum || idx + 1}` },
      });
      tab.addEventListener("click", () => this.switchSittingQuestion(idx));
    });

    if (this.phase === "compose") {
      const pensBtn = bar.createEl("button", {
        cls: "qed-pens-down-btn",
        text: "Pens Down & Grade All 5",
        attr: { type: "button" },
      });
      pensBtn.addEventListener("click", () => this.pensDown());
    } else if (this.phase === "grade") {
      const gradedCount = this.sitting.entries.filter((e) => e.graded).length;
      bar.createSpan({ cls: "qed-panel-hint", text: `Graded ${gradedCount}/${this.sitting.entries.length}` });
    }
  }

  _renderHeader(root) {
    const q = this.question;
    const head = root.createDiv({ cls: "qed-studio-head" });
    const left = head.createDiv({ cls: "qed-studio-title-wrap" });
    const metaRow = left.createDiv({ cls: "qed-studio-meta" });
    metaRow.createSpan({ cls: "qed-studio-qid", text: q.id });
    if (q.skill >= 1 && q.skill <= 7) {
      const sk = FINAL_SKILLS[q.skill - 1];
      metaRow.createSpan({ cls: "qed-studio-skill-pill", text: `Skill ${sk.n} · ${sk.name}` });
    }
    const isOfficial = q.provenance === "official";
    metaRow.createSpan({
      cls: `qed-provenance-badge ${isOfficial ? "is-official" : "is-unofficial"}`,
      text: isOfficial ? "Official sample solution" : "Brain-authored · unofficial",
    });
    // Titles can carry LaTeX (the practice final's Q1 does), so they render as Markdown, not plain text.
    const titleEl = left.createDiv({ cls: "qed-studio-title" });
    renderMarkdown(this.app, q.title || q.id, titleEl, q.sourcePath || "", this.renderChild);

    const controls = head.createDiv({ cls: "qed-studio-controls" });
    if (this.viewMode === "single" && this.phase === "compose") {
      const fadeSel = controls.createDiv({ cls: "qed-studio-fade-select" });
      for (const [lvl, label] of [
        ["F1", "F1 Study"],
        ["F2", "F2 Skeleton"],
        ["F3", "F3 Blank"],
      ]) {
        const b = fadeSel.createEl("button", {
          cls: `qed-seg-btn${this.fade === lvl ? " is-active" : ""}`,
          text: label,
          attr: { type: "button" },
        });
        b.addEventListener("click", () => {
          this.fade = lvl;
          this.render();
        });
      }
    }

    if (this.phase === "compose" && this.fade !== "F1") {
      const modeSel = controls.createDiv({ cls: "qed-studio-mode-toggle" });
      for (const [m, label] of [
        ["typed", "Typed"],
        ["paper", "Paper mode"],
      ]) {
        const b = modeSel.createEl("button", {
          cls: `qed-seg-btn${this.inputMode === m ? " is-active" : ""}`,
          text: label,
          attr: { type: "button" },
        });
        b.addEventListener("click", () => {
          this.inputMode = m;
          this.render();
        });
      }
    }

    if (this.sprintSecLeft != null && this.phase === "compose") {
      const clockWrap = controls.createDiv({ cls: "qed-sprint-clock" });
      this._sprintClockEl = clockWrap.createSpan({
        cls: `qed-sprint-clock-val${this.clockHidden ? " is-hidden" : ""}`,
        text: formatMmSs(this.sprintSecLeft),
      });
      const eye = clockWrap.createEl("button", {
        cls: "qed-icon-btn",
        text: "👁",
        attr: { type: "button", "aria-label": this.clockHidden ? "Show sprint clock" : "Hide sprint clock" },
      });
      eye.addEventListener("click", () => {
        this.clockHidden = !this.clockHidden;
        this.render();
      });
    }

    // Never during a blind sitting: the brain would turn an exam rehearsal into an open-book one.
    if (this.question && this.viewMode === "single") {
      const hinting = this.phase === "compose";
      const askBtn = controls.createEl("button", {
        cls: "qed-icon-btn qed-ask-brain",
        text: "Ask Math-Brain",
        attr: {
          type: "button",
          "aria-label": hinting ? "Ask Math-Brain for a hint on this question" : "Ask Math-Brain about this question",
        },
      });
      askBtn.addEventListener("click", () =>
        this.plugin.activateChat({
          context: this.brainContext(),
          prefill: hinting
            ? "Give me one hint for this question without revealing the solution."
            : "Walk me through the solution and rubric for this question, and compare it with my committed lines.",
          focus: true,
        })
      );
    }
  }

  /** What Math-Brain is told about the question on the desk; hints only until the student commits. */
  brainContext() {
    const q = this.question;
    if (!q) return null;
    const committed = this.phase !== "compose";
    return {
      kind: "studio",
      id: q.id || q.questionId || "",
      title: q.title || "",
      skill: q.skill || 0,
      prompt: q.prompt || "",
      sourcePath: q.sourcePath || "",
      committed,
      committedLines: committed ? [...(this.committedLines || [])] : [],
    };
  }

  _renderCompose(root, mdTasks) {
    const q = this.question;

    // F1 Worked-example study mode (single mode only; never shown in blind exam sitting!)
    if (this.viewMode === "single" && this.fade === "F1") {
      const f1 = root.createDiv({ cls: "qed-panel qed-f1-study" });
      f1.createDiv({ cls: "qed-panel-head" }).createSpan({ cls: "qed-panel-title", text: "F1 · Study the worked example" });
      const exBody = f1.createDiv({ cls: "qed-f1-solution" });
      mdTasks.push(
        renderMarkdown(this.app, q.solution || "_No worked solution recorded._", exBody, q.sourcePath || "", this.renderChild).then(() =>
          bindInternalLinks(exBody, (href, nl) => this.plugin.openNoteCard(href, { newLeaf: nl }))
        )
      );
      f1.createDiv({ cls: "qed-muted", text: "Write a 1-line self-explanation of the key proof move (≥ 10 characters) to unlock F2 Skeleton." });
      const ta = f1.createEl("textarea", {
        cls: "qed-slot-input",
        attr: { rows: "2", placeholder: "Why does this opening / key move work?" },
      });
      ta.value = this.f1SelfExplain;
      const unlockBtn = f1.createEl("button", {
        cls: "qed-commit-btn",
        text: "Unlock F2 Skeleton →",
        attr: { type: "button" },
      });
      const syncF1 = () => {
        unlockBtn.disabled = String(this.f1SelfExplain || "").trim().length < 10;
      };
      syncF1();
      ta.addEventListener("input", () => {
        this.f1SelfExplain = ta.value;
        syncF1();
      });
      unlockBtn.addEventListener("click", () => {
        if (q.skill >= 1 && q.skill <= 7) {
          this.plugin.updateSkillFade(q.skill, { f1SelfExplain: this.f1SelfExplain });
          this.plugin.saveProgress();
          this.plugin.refreshAll();
        }
        this.fade = "F2";
        this.render();
      });
      return;
    }

    const workPanel = root.createDiv({ cls: "qed-panel qed-compose-panel" });

    if (this.inputMode === "typed") {
      // Chalk symbol strip
      const bar = workPanel.createDiv({ cls: "qed-chalk-bar" });
      bar.createSpan({ cls: "qed-muted", text: "Symbols:" });
      for (const sym of CHALK_SYMBOLS) {
        const b = bar.createEl("button", {
          cls: "qed-chalk-sym",
          text: sym,
          attr: { type: "button", "aria-label": `Insert ${sym}` },
        });
        b.addEventListener("click", () => this._insertSymbol(sym));
      }

      if (this.fade === "F2" && this.viewMode === "single") {
        if (q.skeleton) {
          const skHint = workPanel.createDiv({ cls: "qed-skeleton-hint" });
          skHint.createDiv({ cls: "qed-muted", text: "Skeleton cue:" });
          mdTasks.push(renderMarkdown(this.app, q.skeleton, skHint.createDiv(), q.sourcePath || "", this.renderChild));
        }
        const slots = SCAFFOLD_TEMPLATES[q.rubricId] || SCAFFOLD_TEMPLATES["non-induction-proof"];
        for (const slot of slots) {
          const wrap = workPanel.createDiv({ cls: "qed-slot-wrap" });
          wrap.createEl("label", { cls: "qed-slot-label", text: slot.label });
          const ta = wrap.createEl("textarea", {
            cls: "qed-slot-input",
            attr: { rows: "3", placeholder: slot.placeholder },
          });
          ta.value = this.slotValues[slot.id] || "";
          ta.addEventListener("focus", () => {
            this._activeTextarea = ta;
          });
          ta.addEventListener("input", () => {
            this.slotValues[slot.id] = ta.value;
            this._syncCommitButton();
          });
          if (!this._activeTextarea) this._activeTextarea = ta;
        }
      } else {
        const ta = workPanel.createEl("textarea", {
          cls: "qed-blank-editor",
          attr: {
            rows: "12",
            placeholder: "Write your proof line by line (plain text is fine — no LaTeX penalty). Commit before seeing the solution.",
          },
        });
        ta.value = this.draftText || "";
        this._activeTextarea = ta;
        ta.addEventListener("focus", () => {
          this._activeTextarea = ta;
        });
        ta.addEventListener("input", () => {
          this.draftText = ta.value;
          if (this.viewMode === "sitting") this._saveSittingEntry(this.sitting.currentIdx, false);
          this._syncCommitButton();
        });
      }

      if (this.viewMode === "single" && this.fade === "F3") {
        const hintRow = workPanel.createDiv({ cls: "qed-hint-row" });
        const hintBtn = hintRow.createEl("button", {
          cls: "qed-icon-btn",
          text: this.usedHint ? "Skeleton hint revealed (assisted)" : "Show skeleton hint (marks assisted)",
          attr: { type: "button" },
        });
        hintBtn.addEventListener("click", () => {
          this.usedHint = true;
          this.render();
        });
        if (this.usedHint) {
          const slots = SCAFFOLD_TEMPLATES[q.rubricId] || SCAFFOLD_TEMPLATES["non-induction-proof"];
          const box = workPanel.createDiv({ cls: "qed-skeleton-hint" });
          if (q.skeleton) {
            mdTasks.push(renderMarkdown(this.app, q.skeleton, box.createDiv(), q.sourcePath || "", this.renderChild));
          } else {
            for (const s of slots) box.createDiv({ cls: "qed-muted", text: `• ${s.label}` });
          }
        }
      }
    } else {
      // Paper mode: photo scan dropzone + 3-line paper commit receipt
      const paperPanel = workPanel.createDiv({ cls: "qed-paper-panel" });
      paperPanel.createDiv({
        cls: "qed-muted",
        text: "Work it out on real paper or iPad, then commit with EITHER a pasted/dropped photo scan OR the 3-line Paper Commit Receipt below.",
      });

      const dropzone = paperPanel.createDiv({ cls: "qed-dropzone" });
      dropzone.createDiv({
        text: this.scanPath
          ? `Attached scan: ${this.scanPath}`
          : "Paste (Cmd+V), drag-and-drop, or choose a photo of your handwritten work (saved to my-work/scans/)",
      });
      const fileInput = dropzone.createEl("input", {
        cls: "qed-scan-input",
        attr: { type: "file", accept: "image/png,image/jpeg,image/webp" },
      });
      const handleFile = async (fileObj) => {
        if (!fileObj || typeof fileObj.arrayBuffer !== "function") return;
        const buf = await fileObj.arrayBuffer();
        const ext = (fileObj.name && fileObj.name.split(".").pop()) || (fileObj.type && fileObj.type.split("/").pop()) || "png";
        this.scanPath = await this.plugin.workStore.saveScan(q.id, buf, ext);
        if (this.viewMode === "sitting") this._saveSittingEntry(this.sitting.currentIdx, false);
        this.render();
      };
      fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
      });
      dropzone.addEventListener("dragover", (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
      });
      dropzone.addEventListener("drop", (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        const f = evt && evt.dataTransfer && evt.dataTransfer.files && evt.dataTransfer.files[0];
        if (f) handleFile(f);
      });
      dropzone.addEventListener("paste", (evt) => {
        const items = (evt && evt.clipboardData && evt.clipboardData.items) || [];
        for (const item of items) {
          if (item && item.type && item.type.startsWith("image/") && typeof item.getAsFile === "function") {
            const f = item.getAsFile();
            if (f) handleFile(f);
          }
        }
      });

      const receiptWrap = paperPanel.createDiv({ cls: "qed-receipt-wrap" });
      receiptWrap.createDiv({ cls: "qed-panel-title", text: "3-Line Paper Commit Receipt" });
      const fields = [
        ["method", "1. Method / skeleton chosen (e.g. pumping lemma, Kruskal, contradiction)"],
        ["opening", "2. Opening move / witness / formula (e.g. w = 1^{p+2}(01)^p, char eq roots)"],
        ["finalAns", "3. Final answer / contradiction / weight"],
      ];
      for (const [key, label] of fields) {
        const row = receiptWrap.createDiv({ cls: "qed-slot-wrap" });
        row.createEl("label", { cls: "qed-slot-label", text: label });
        const inp = row.createEl("input", {
          cls: "qed-receipt-input",
          attr: { type: "text", placeholder: label },
        });
        inp.value = this.paperReceipt[key] || "";
        inp.addEventListener("input", () => {
          this.paperReceipt[key] = inp.value;
          if (this.viewMode === "sitting") this._saveSittingEntry(this.sitting.currentIdx, false);
          this._syncCommitButton();
        });
      }
    }

    // Confidence & Commit gate (single mode; sitting uses Pens Down)
    const gate = root.createDiv({ cls: "qed-panel qed-commit-bar" });
    const confWrap = gate.createDiv({ cls: "qed-confidence-group" });
    confWrap.createSpan({ cls: "qed-muted", text: "Pre-reveal confidence:" });
    for (const [val, label] of [
      ["guessing", "Guessing"],
      ["shaky", "Shaky"],
      ["solid", "Solid"],
    ]) {
      const pill = confWrap.createEl("button", {
        cls: `qed-confidence-pill${this.confidence === val ? " is-active" : ""}`,
        text: label,
        attr: { type: "button", "aria-pressed": this.confidence === val ? "true" : "false" },
      });
      pill.addEventListener("click", () => {
        this.confidence = val;
        if (this.viewMode === "sitting") this._saveSittingEntry(this.sitting.currentIdx, false);
        this.render();
      });
    }

    if (this.viewMode === "single") {
      this._commitBtn = gate.createEl("button", {
        cls: "qed-commit-btn",
        text: "Commit & Reveal Solution",
        attr: { type: "button" },
      });
      this._commitBtn.addEventListener("click", () => this.commitAttempt());
      this._syncCommitButton();
    } else {
      const hint = gate.createSpan({
        cls: "qed-muted",
        text: "Zero spoilers until Pens Down. Switch tabs Q1–Q5 anytime to bank mechanical questions first.",
      });
      this._commitBtn = null;
      void hint;
    }
  }

  _syncCommitButton() {
    if (!this._commitBtn) return;
    const ok = this.canCommit();
    this._commitBtn.disabled = !ok;
    if (this._commitBtn.setAttr) this._commitBtn.setAttr("aria-disabled", ok ? "false" : "true");
  }

  _insertSymbol(sym) {
    const ta = this._activeTextarea;
    if (!ta) return;
    const start = typeof ta.selectionStart === "number" ? ta.selectionStart : (ta.value || "").length;
    const end = typeof ta.selectionEnd === "number" ? ta.selectionEnd : start;
    const v = ta.value || "";
    ta.value = v.slice(0, start) + sym + v.slice(end);
    if (typeof ta.selectionStart === "number") {
      ta.selectionStart = ta.selectionEnd = start + sym.length;
    }
    if (typeof ta.focus === "function") ta.focus();
    if (ta.dispatchEvent && typeof Event === "function") {
      ta.dispatchEvent(new Event("input"));
    } else {
      this.draftText = ta.value;
    }
  }

  _renderGrade(root, mdTasks) {
    const q = this.question;
    const rubric = RUBRICS[q.rubricId] || RUBRICS["non-induction-proof"];
    const split = root.createDiv({ cls: "qed-grade-split" });

    // LEFT: Frozen lines + First diverging line + trap chips
    const left = split.createDiv({ cls: "qed-panel qed-grade-left" });
    left.createDiv({ cls: "qed-panel-head" }).createSpan({ cls: "qed-panel-title", text: "Your frozen proof" });

    if (this.scanPath) {
      const scanFile = this.app.vault.getAbstractFileByPath(this.scanPath);
      const scanBox = left.createDiv({ cls: "qed-scan-preview" });
      if (scanFile && typeof this.app.vault.getResourcePath === "function") {
        scanBox.createEl("img", { attr: { src: this.app.vault.getResourcePath(scanFile), alt: "Handwritten proof scan" } });
      } else {
        scanBox.createDiv({ cls: "qed-muted", text: `Scan: ${this.scanPath}` });
      }
    }

    const linesBox = left.createDiv({ cls: "qed-diff-lines" });
    (this.committedLines || []).forEach((line, idx) => {
      const lineNum = idx + 1;
      const lineBtn = linesBox.createEl("button", {
        cls: `qed-diff-line${!this.allEquivalent && this.firstDivergenceLine === lineNum ? " is-diverged" : ""}`,
        attr: { type: "button", "aria-label": `Mark line L${lineNum} as first diverging line` },
      });
      lineBtn.createSpan({ cls: "qed-diff-num", text: `L${lineNum}` });
      lineBtn.createSpan({ cls: "qed-diff-text", text: line });
      lineBtn.addEventListener("click", () => {
        this.allEquivalent = false;
        this.firstDivergenceLine = lineNum;
        this.render();
      });
    });

    const equivBtn = left.createEl("button", {
      cls: `qed-all-equiv${this.allEquivalent ? " is-active" : ""}`,
      text: `${this.allEquivalent ? "☑" : "☐"} All lines logically equivalent (no divergence)`,
      attr: { type: "button", "aria-pressed": this.allEquivalent ? "true" : "false" },
    });
    equivBtn.addEventListener("click", () => {
      this.allEquivalent = !this.allEquivalent;
      if (this.allEquivalent) this.firstDivergenceLine = 0;
      this.render();
    });

    const noteLabel = left.createEl("label", {
      cls: "qed-slot-label",
      text: this.allEquivalent
        ? "Optional takeaway note"
        : `1-line self-explanation for ${this.firstDivergenceLine >= 1 ? `L${this.firstDivergenceLine}` : "the first diverging line"} (required, ≥ 5 chars)`,
    });
    void noteLabel;
    const divInput = left.createEl("input", {
      cls: "qed-divergence-note",
      attr: { type: "text", placeholder: "What rule, quantifier, or step diverged here?" },
    });
    divInput.value = this.divergenceNote || "";
    divInput.addEventListener("input", () => {
      this.divergenceNote = divInput.value;
      this._syncSaveGradeButton();
    });

    // Suggested Misconception Catalog trap chips
    const trapIds = SKILL_TRAPS[q.skill] || SKILL_TRAPS[0];
    const trapRow = left.createDiv({ cls: "qed-trap-chips" });
    trapRow.createSpan({ cls: "qed-muted", text: "Misconception tag (optional):" });
    for (const tid of trapIds) {
      const chip = trapRow.createEl("button", {
        cls: `qed-trap-chip${this.selectedTrap === tid ? " is-active" : ""}`,
        text: tid,
        attr: { type: "button" },
      });
      chip.addEventListener("click", () => {
        this.selectedTrap = this.selectedTrap === tid ? "" : tid;
        this.render();
      });
    }

    // RIGHT: Reference solution + Atomic Hendrix Rubric
    const right = split.createDiv({ cls: "qed-panel qed-grade-right" });
    const solHead = right.createDiv({ cls: "qed-panel-head" });
    solHead.createSpan({ cls: "qed-panel-title", text: "Reference solution" });
    const isOfficial = q.provenance === "official";
    solHead.createSpan({
      cls: `qed-provenance-badge ${isOfficial ? "is-official" : "is-unofficial"}`,
      text: isOfficial ? "Official sample solution" : "Brain-authored · unofficial",
    });

    const solBody = right.createDiv({ cls: "qed-solution-body" });
    mdTasks.push(
      renderMarkdown(this.app, q.solution || "_No solution recorded._", solBody, q.sourcePath || "", this.renderChild).then(() =>
        bindInternalLinks(solBody, (href, nl) => this.plugin.openNoteCard(href, { newLeaf: nl }))
      )
    );

    const rubricPanel = right.createDiv({ cls: "qed-rubric-panel" });
    rubricPanel.createDiv({ cls: "qed-panel-title", text: `Hendrix rubric · ${rubric.name}` });
    if (rubric.provenance === "brain") {
      rubricPanel.createDiv({
        cls: "qed-rubric-provenance-note",
        text: "Brain-authored checklist. The official practice final gives this question 20 points without a published split.",
      });
    }

    const res = this.computeScore();
    for (const bucket of res.buckets) {
      const bEl = rubricPanel.createDiv({ cls: "qed-rubric-bucket" });
      const bHead = bEl.createDiv({ cls: "qed-rubric-bucket-head" });
      bHead.createSpan({ text: bucket.name });
      bHead.createSpan({ cls: "qed-muted", text: `${bucket.earned}/${bucket.max}` });
      for (const item of bucket.items) {
        const lbl = bEl.createEl("label", { cls: "qed-rubric-item" });
        const cb = lbl.createEl("input", { attr: { type: "checkbox" } });
        cb.checked = item.checked;
        lbl.createSpan({ text: `${item.label} (+${item.points})` });
        cb.addEventListener("change", () => {
          if (cb.checked) this.checkedRubric.add(item.id);
          else this.checkedRubric.delete(item.id);
          this._refreshRubricTotals(rubricPanel);
        });
      }
    }

    this._rubricTotalEl = rubricPanel.createDiv({ cls: "qed-rubric-total" });
    this._calibrationWarnEl = rubricPanel.createDiv({ cls: "qed-calibration-warn" });
    this._refreshRubricTotals(rubricPanel);

    this._renderBrainReview(rubricPanel, mdTasks);

    const actions = rubricPanel.createDiv({ cls: "qed-grade-actions" });
    const pinBtn = actions.createEl("button", {
      cls: "qed-pin-btn",
      text: "Pin fix to my-work/Notes Sheet Patches.md",
      attr: { type: "button" },
    });
    pinBtn.addEventListener("click", async () => {
      const text =
        String(this.divergenceNote || "").trim() ||
        (this.selectedTrap ? `Watch ${this.selectedTrap} on ${q.title}` : `Review ${q.title}`);
      await this.plugin.pinToNotesSheet({
        skill: q.skill,
        trapId: this.selectedTrap,
        questionId: q.id,
        text,
      });
      new Notice("Pinned fix to my-work/Notes Sheet Patches.md");
    });

    this._saveGradeBtn = actions.createEl("button", {
      cls: "qed-save-grade-btn",
      text: this.viewMode === "sitting" ? "Save & Next Question →" : "Save Grade",
      attr: { type: "button" },
    });
    this._saveGradeBtn.addEventListener("click", () => this.saveGrade());
    this._syncSaveGradeButton();

    if (this.lastSavedPath && this.viewMode === "single") {
      const savedRow = rubricPanel.createDiv({ cls: "qed-saved-row" });
      savedRow.createSpan({ cls: "qed-muted", text: `Saved to ${this.lastSavedPath}` });
      const nextBtn = savedRow.createEl("button", {
        cls: "qed-prove-btn",
        text: "Next question →",
        attr: { type: "button" },
      });
      nextBtn.addEventListener("click", async () => {
        const nextQ = await this.plugin.pickSprintQuestion(q.skill || null);
        if (nextQ) this.loadQuestion(nextQ);
      });
    }
  }

  /* ----- Math-Brain review: a second opinion on the committed lines, anchored to the same rubric ----- */

  gradePacket() {
    const q = this.question;
    const rubric = RUBRICS[q.rubricId] || RUBRICS["non-induction-proof"];
    return {
      id: q.id || q.questionId || "",
      title: q.title || "",
      skill: q.skill || 0,
      prompt: q.prompt || "",
      solution: q.solution || "",
      provenance: q.provenance || "unofficial",
      sourcePath: q.sourcePath || "",
      rubric,
      maxScore: q.maxScore || rubric.maxPoints,
      answerLines: [...(this.committedLines || [])],
      mode: this.committedMode || "typed",
      fade: this.viewMode === "sitting" ? "F3" : this.fade,
      usedHint: !!this.usedHint,
      scanPath: this.scanPath ? this._absoluteVaultPath(this.scanPath) : null,
    };
  }

  _absoluteVaultPath(rel) {
    const base = this.plugin.brainClient ? this.plugin.brainClient.vaultPath() : "";
    return base ? `${base.replace(/[\\/]+$/, "")}/${rel}` : rel;
  }

  async requestBrainReview() {
    if (this.phase !== "grade" || !this.question || this.grading) return null;
    this.brainSetup = await this.plugin.brainClient.checkSetup({ force: !!this.brainSetup });
    if (!this.brainSetup.ok) {
      await this.render();
      return null;
    }
    this.grading = true;
    this.brainReviewError = null;
    await this.render();
    try {
      this.brainReview = await this.plugin.brainClient.grade(this.gradePacket());
    } catch (err) {
      this.brainReviewError = (err && err.message) || String(err);
      if (this.plugin.brainClient.noteRuntimeError(err)) this.brainSetup = this.plugin.brainClient.setup;
    }
    this.grading = false;
    await this.render();
    return this.brainReview;
  }

  /** The student keeps the final say: applying copies the suggested marks into the checklist, which stays editable. */
  applyBrainReview() {
    const r = this.brainReview;
    if (!r) return;
    this.checkedRubric = new Set(r.earnedIds);
    if (r.firstDivergenceLine > 0) {
      this.allEquivalent = false;
      this.firstDivergenceLine = r.firstDivergenceLine;
    } else if (r.score === r.maxScore) {
      this.allEquivalent = true;
      this.firstDivergenceLine = 0;
    }
    if (!String(this.divergenceNote || "").trim() && r.fixes.length) this.divergenceNote = r.fixes[0];
    if (r.misconception) this.selectedTrap = r.misconception;
    this.render();
  }

  _renderBrainReview(panel, mdTasks) {
    const box = panel.createDiv({ cls: "qed-review" });
    const head = box.createDiv({ cls: "qed-review-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Math-Brain review" });
    const btn = head.createEl("button", {
      cls: "qed-icon-btn qed-review-btn",
      text: this.grading ? "Grading…" : this.brainReview ? "Grade again" : "Get Math-Brain feedback",
      attr: { type: "button", "aria-busy": this.grading ? "true" : "false" },
    });
    btn.disabled = this.grading;
    btn.addEventListener("click", () => this.requestBrainReview());
    if (this.brainSetup && !this.brainSetup.ok) {
      renderSetupHelp(box, this.brainSetup, { compact: true, onRecheck: () => this.requestBrainReview(), onSettings: () => this.plugin.openSettings() });
      return;
    }
    if (this.grading) {
      const status = box.createDiv({ cls: "qed-muted qed-grade-status" });
      if (this._gradeTick) this._gradeTick();
      this._gradeTick = this.plugin.brainClient.startGradeTicker(status);
      return;
    }
    if (this._gradeTick) {
      this._gradeTick();
      this._gradeTick = null;
    }
    if (this.brainReviewError) box.createDiv({ cls: "qed-chat-error", attr: { role: "alert" }, text: this.brainReviewError });
    const r = this.brainReview;
    if (!r) {
      box.createDiv({ cls: "qed-muted", text: "Claude Code grades your frozen lines against the same rubric and explains each mark. Your own checklist stays the grade of record." });
      return;
    }
    const body = box.createDiv({ cls: "qed-review-body" });
    mdTasks.push(
      renderMarkdown(this.app, this.plugin.brainClient.reviewMarkdown(r), body, this.question.sourcePath || "", this.renderChild).then(() =>
        bindInternalLinks(body, (href, nl) => this.plugin.openNoteCard(href, { newLeaf: nl }))
      )
    );
    const row = box.createDiv({ cls: "qed-review-actions" });
    const mine = this.computeScore();
    row.createSpan({ cls: "qed-muted", text: `Your checklist: ${mine.score}/${mine.maxScore} · Math-Brain: ${r.score}/${r.maxScore}` });
    const apply = row.createEl("button", { cls: "qed-prove-btn qed-review-apply", text: "Apply to checklist", attr: { type: "button" } });
    apply.addEventListener("click", () => this.applyBrainReview());
  }

  _refreshRubricTotals() {
    const res = this.computeScore();
    if (this._rubricTotalEl) {
      this._rubricTotalEl.setText(
        `Score: ${res.score} / ${res.maxScore} · Structure: ${res.structureFull ? "full ✓" : "incomplete"}`
      );
    }
    const overconfident = this.confidence === "solid" && res.maxScore > 0 && res.score / res.maxScore < 0.8;
    if (this._calibrationWarnEl) {
      if (overconfident) {
        this._calibrationWarnEl.removeClass("is-hidden");
        this._calibrationWarnEl.setText(
          "Overconfidence warning: you rated Solid before reveal, but scored below 80%. Added to spaced review."
        );
      } else {
        this._calibrationWarnEl.addClass("is-hidden");
        this._calibrationWarnEl.setText("");
      }
    }
  }

  _syncSaveGradeButton() {
    if (!this._saveGradeBtn) return;
    const ok = this.canSaveGrade();
    this._saveGradeBtn.disabled = !ok;
    if (this._saveGradeBtn.setAttr) this._saveGradeBtn.setAttr("aria-disabled", ok ? "false" : "true");
  }

  _renderExamReport(root, report) {
    const card = root.createDiv({ cls: "qed-panel qed-exam-report" });
    card.createDiv({ cls: "qed-panel-title", text: `Exam Sitting Report · ${report.paper}` });
    card.createDiv({
      cls: "qed-stat-value",
      text: `${report.totalScore} / ${report.maxScore} (${formatMmSs(report.elapsedSec)})`,
    });
    if (report.path) {
      card.createDiv({ cls: "qed-muted", text: `Saved report: ${report.path}` });
    }
    const list = card.createDiv({ cls: "qed-report-list" });
    for (const q of report.questions) {
      const row = list.createDiv({ cls: "qed-report-row" });
      row.createSpan({ text: `Q${q.qNum} (${q.questionId}) · Skill ${q.skill}` });
      row.createSpan({ text: `${q.score}/${q.maxScore} · ${formatMmSs(q.elapsedSec)}` });
    }
    const btns = card.createDiv({ cls: "qed-grade-actions" });
    const homeBtn = btns.createEl("button", { cls: "qed-commit-btn", text: "Back to Q.E.D. Home", attr: { type: "button" } });
    homeBtn.addEventListener("click", () => this.plugin.activateHome());
  }
}

/* ---------- home view ---------- */

class QedHomeView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.trapOffset = 0;
    this.dirty = false;
    this.renderHandle = null;
  }

  getViewType() {
    return VIEW_TYPE;
  }

  getDisplayText() {
    return "Q.E.D. Home";
  }

  getIcon() {
    return "sigma";
  }

  async onOpen() {
    this.registerInterval(window.setInterval(() => this.updateCountdown(), 1000));
    this.registerEvent(this.app.metadataCache.on("resolved", () => this.renderSoon()));
    await this.drawHome();
  }

  async onClose() {
    window.clearTimeout(this.renderHandle);
    this.renderHandle = null;
    this.contentEl.empty();
  }

  renderSoon() {
    window.clearTimeout(this.renderHandle);
    this.renderHandle = window.setTimeout(() => this.drawHome(), 300);
  }

  async drawHome() {
    if (this.rendering) {
      this.renderAgain = true;
      return;
    }
    this.rendering = true;
    try {
      if (this.renderChild) this.removeChild(this.renderChild);
      this.renderChild = this.addChild(new Component());
      const root = createDiv({ cls: "qed-home" });
      const course = this.plugin.course;
      const lectures = course.lectures();
      const modules = course.modules(lectures);
      const l27 = lectures.find((l) => l.number === 27) || null;
      const progress = new Map();
      await Promise.all(
        lectures.map(async (lecture) => {
          progress.set(lecture.file.path, await this.plugin.lectureProgress(lecture));
        })
      );

      const mode = this.plugin.data.settings.homeMode === "full" ? "full" : "final";
      this.renderHero(root, lectures, progress, mode);

      const grid = root.createDiv({ cls: "qed-grid" });
      const main = grid.createDiv({ cls: "qed-side" });
      if (mode === "final") {
        // Skills FIRST above the fold; Proof Chain collapsed inside <details class="qed-drawer">
        this.renderSkills(main.createDiv({ cls: "qed-panel qed-skills" }), lectures, progress);
        const drawer = main.createEl("details", { cls: "qed-drawer" });
        drawer.createEl("summary", {
          cls: "qed-drawer-summary",
          text: `The proof chain · ${lectures.length} lectures (expand)`,
        });
        this.renderChain(drawer.createDiv({ cls: "qed-panel qed-chain" }), modules, progress, l27);
      } else {
        this.renderChain(main.createDiv({ cls: "qed-panel qed-chain" }), modules, progress, l27);
        this.renderSkills(main.createDiv({ cls: "qed-panel qed-skills" }), lectures, progress);
      }

      const side = grid.createDiv({ cls: "qed-side" });
      this.renderActions(side.createDiv({ cls: "qed-panel" }), lectures, mode);
      const trapPanel = side.createDiv({ cls: "qed-panel qed-trap" });
      await this.renderTrap(trapPanel, mode);
      if (mode === "full") {
        this.renderPicture(side.createDiv({ cls: "qed-panel qed-picture" }));
      }

      if (mode === "final") {
        this.renderSprintStrip(root.createDiv({ cls: "qed-panel" }));
      } else {
        const bottom = root.createDiv({ cls: "qed-grid qed-bottom" });
        this.renderAreas(bottom.createDiv({ cls: "qed-panel" }));
        this.renderStreak(bottom.createDiv({ cls: "qed-panel" }));
      }

      root.createDiv({
        cls: "qed-footer",
        text: "Unofficial study aid · progress lives in plugin data & my-work/ · wiki/ notes are never modified",
      });

      this.contentEl.empty();
      this.contentEl.addClass("qed-home-container");
      this.contentEl.appendChild(root);
      this.updateCountdown();
    } catch (err) {
      console.error("[Q.E.D. Home] render failed", err);
      this.contentEl.empty();
      this.contentEl.addClass("qed-home-container");
      const box = this.contentEl.createDiv({ cls: "qed-home" }).createDiv({ cls: "qed-panel" });
      box.createDiv({ cls: "qed-panel-title", text: "Q.E.D. Home could not draw" });
      box.createEl("pre", { cls: "qed-muted", text: String((err && err.stack) || err) });
    } finally {
      this.rendering = false;
      if (this.renderAgain) {
        this.renderAgain = false;
        this.renderSoon();
      }
    }
  }

  /* Not named open(): View.open() is Obsidian's own lifecycle hook that calls onOpen(). */
  // Lecture chips, stations and hub links open the note card; Cmd/Ctrl-click still opens the editor.
  jumpTo(linktext, newLeaf) {
    this.plugin.openNoteCard(linktext, { newLeaf });
  }

  /* ----- hero ----- */

  renderHero(root, lectures, progress, mode) {
    const hero = root.createDiv({ cls: "qed-hero" });
    const left = hero.createDiv({ cls: "qed-hero-text" });

    const topRow = left.createDiv({ cls: "qed-hero-top" });
    const hour = new Date().getHours();
    const greeting = hour < 5 ? "Still up?" : hour < 12 ? "Good morning." : hour < 18 ? "Good afternoon." : "Good evening.";
    topRow.createDiv({ cls: "qed-greeting", text: greeting });

    const toggle = topRow.createDiv({ cls: "qed-mode-toggle" });
    for (const [val, label] of [
      ["final", "Final focus"],
      ["full", "Full course"],
    ]) {
      const btn = toggle.createEl("button", {
        cls: `qed-seg-btn${mode === val ? " is-active" : ""}`,
        text: label,
        attr: { type: "button", "aria-pressed": mode === val ? "true" : "false" },
      });
      btn.addEventListener("click", () => {
        if (this.plugin.data.settings.homeMode === val) return;
        this.plugin.data.settings.homeMode = val;
        this.plugin.saveProgress();
        this.drawHome();
      });
    }

    const title = left.createDiv({ cls: "qed-title" });
    title.createSpan({ text: "Q.E.D." });
    title.createSpan({ cls: "qed-title-sub", text: "Discrete Math Foundations · CS 810-B" });
    left.createDiv({ cls: "qed-tagline", text: "Read. Picture. Prove. Practice. Pass." });

    const all = [...progress.values()];
    const stats = left.createDiv({ cls: "qed-stats" });
    const stat = (value, label) => {
      const s = stats.createDiv({ cls: "qed-stat" });
      s.createDiv({ cls: "qed-stat-value", text: value });
      s.createDiv({ cls: "qed-stat-label", text: label });
    };

    let overall;
    if (mode === "final") {
      const readinessList = FINAL_SKILLS.map((s) => this.plugin.skillReadiness(s.n));
      const readyCount = readinessList.filter((r) => r.tier === "ready").length;
      const gradedCount = (this.plugin.data.attemptLog || []).length;
      const dueCount = this.plugin.dueReviews().length;
      stat(`${readyCount}/7`, "skills exam-ready");
      stat(`${gradedCount}`, "graded proofs");
      stat(`${dueCount}`, "due reviews");
      stat(`${this.plugin.streak()}🔥`, "day streak");
      overall = readinessList.reduce((sum, r) => sum + r.pct, 0) / FINAL_SKILLS.length;
    } else {
      stat(`${all.filter((p) => p.mastered).length}/${lectures.length}`, "lectures mastered");
      stat(`${all.reduce((n, p) => n + p.got, 0)}/${all.reduce((n, p) => n + p.total, 0)}`, "self-checks solid");
      stat(`${this.plugin.data.quizAnswered || 0}`, "quiz answers");
      stat(`${this.plugin.streak()}🔥`, "day streak");
      overall = all.length ? all.reduce((n, p) => n + p.score, 0) / all.length : 0;
    }

    const bar = left.createDiv({ cls: "qed-overall" });
    bar.createDiv({ cls: "qed-overall-fill" }).style.width = `${Math.round(overall * 100)}%`;
    bar.setAttr("aria-label", `Progress ${Math.round(overall * 100)}%`);

    const clock = hero.createDiv({ cls: "qed-countdown" });
    const clockHead = clock.createDiv({ cls: "qed-countdown-head" });
    clockHead.createDiv({ cls: "qed-countdown-label", text: this.plugin.data.settings.examLabel });
    const editBtn = clockHead.createEl("button", {
      cls: "qed-countdown-edit",
      text: "✎",
      attr: { type: "button", "aria-label": "Edit exam date and time in settings" },
    });
    editBtn.addEventListener("click", () => {
      if (!this.plugin.openSettingsTab()) {
        new Notice("Open Settings → Q.E.D. Home to set your exam date and time.");
      }
    });
    this.countdownPhase = clock.createDiv({ cls: "qed-countdown-phase" });
    this.countdownValue = clock.createDiv({ cls: "qed-countdown-value" });
    this.countdownNote = clock.createDiv({ cls: "qed-countdown-note" });
    this.countdownEl = clock;
  }

  updateCountdown(nowMs = Date.now()) {
    if (!this.countdownValue || !this.countdownEl) return;
    const at = new Date(this.plugin.data.settings.examAt);
    this.countdownEl.removeClass(
      "is-phase-drill",
      "is-phase-rehearsal",
      "is-phase-taper",
      "is-today",
      "is-live",
      "is-done"
    );
    if (isNaN(at.getTime())) {
      if (this.countdownPhase) this.countdownPhase.setText("");
      this.countdownValue.setText("—");
      this.countdownNote.setText("Click ✎ to set your exam date and time");
      return;
    }
    const nowDate = new Date(nowMs);
    const left = at.getTime() - nowMs;
    const when = at.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

    if (left > 0) {
      const hoursLeft = left / 3600000;
      let phaseLabel;
      if (dayKey(at) === dayKey(nowDate)) {
        this.countdownEl.addClass("is-today");
        phaseLabel = "Exam day";
      } else if (hoursLeft <= 36) {
        this.countdownEl.addClass("is-phase-taper");
        phaseLabel = "Patch & taper";
      } else if (hoursLeft <= 72) {
        this.countdownEl.addClass("is-phase-rehearsal");
        phaseLabel = "Rehearsal";
      } else {
        this.countdownEl.addClass("is-phase-drill");
        phaseLabel = "Drill";
      }
      if (this.countdownPhase) this.countdownPhase.setText(phaseLabel);
      this.countdownValue.setText(formatDuration(left));
      const baseNote = this.plugin.data.settings.examNote;
      const hour = nowDate.getHours();
      const sleepNudge =
        hour >= 22 || hour < 5 || (hoursLeft <= 18 && hour >= 20)
          ? " · Rest well—sleep consolidates proofs."
          : "";
      this.countdownNote.setText(`${baseNote ? `${when} · ${baseNote}` : when}${sleepNudge}`);
    } else if (-left < EXAM_WINDOW_MS) {
      this.countdownEl.addClass("is-live");
      if (this.countdownPhase) this.countdownPhase.setText("Live");
      this.countdownValue.setText("In progress");
      this.countdownNote.setText("You've done the work. Go prove it.");
    } else {
      this.countdownEl.addClass("is-done");
      if (this.countdownPhase) this.countdownPhase.setText("Complete");
      this.countdownValue.setText("Done ∎");
      this.countdownNote.setText("Course complete. Click ✎ if your sitting is on another date.");
    }
  }

  /* ----- final exam skills (L27, performance-grounded) ----- */

  renderSkills(panel, lectures, progress) {
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Final exam skills" });
    head.createSpan({ cls: "qed-panel-hint", text: "L27 slide 2 · 5 × 20 points · 150 min" });
    const byNumber = new Map(lectures.map((l) => [l.number, l]));

    for (const skill of FINAL_SKILLS) {
      const mapped = skill.lectures.map((n) => byNumber.get(n)).filter(Boolean);
      const readiness = this.plugin.skillReadiness(skill.n);
      const fadeState = this.plugin.skillFade(skill.n);
      const fadeBadgeText = fadeState.fade === "ready" ? "∎" : fadeState.fade;

      const row = panel.createDiv({ cls: "qed-skill" });
      row.createSpan({ cls: "qed-skill-num", text: String(skill.n) });

      const body = row.createDiv({ cls: "qed-skill-body" });
      const title = body.createDiv({ cls: "qed-skill-title" });
      const link = title.createEl("a", { cls: "qed-link", text: skill.name, attr: { href: "#" } });
      link.addEventListener("click", (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        this.jumpTo(`L27 Final Exam Review#${skill.section}`, !!(evt && (evt.metaKey || evt.ctrlKey)));
      });
      title.createSpan({
        cls: "qed-skill-fade",
        text: fadeBadgeText,
        attr: { "aria-label": `Fading stage ${fadeBadgeText}` },
      });
      title.createSpan({
        cls: `qed-skill-tier is-${readiness.tier}`,
        text: readiness.label,
      });
      title.createSpan({
        cls: `qed-skill-tested${skill.tested.startsWith("not") ? " is-gap" : ""}`,
        text: skill.tested,
      });

      const bar = body.createDiv({ cls: "qed-skill-bar" });
      bar.createDiv({ cls: `qed-skill-fill is-${readiness.tier}` }).style.width = `${Math.round(readiness.pct * 100)}%`;

      const chips = row.createDiv({ cls: "qed-skill-chips" });
      for (const lecture of mapped) {
        const p = progress.get(lecture.file.path) || { got: 0, total: 0, status: "none" };
        const chip = chips.createEl("button", {
          cls: `qed-skill-chip is-${p.status}`,
          text: `L${pad2(lecture.number)}`,
          attr: { type: "button", "aria-label": `${lecture.title}\n${p.got}/${p.total} self-checks` },
        });
        chip.addEventListener("click", (evt) => this.jumpTo(lecture.file.path, !!(evt && (evt.metaKey || evt.ctrlKey))));
      }

      const tools = row.createDiv({ cls: "qed-skill-tools" });
      const proveBtn = tools.createEl("button", {
        cls: "qed-prove-btn",
        text: "✎ Prove",
        attr: { type: "button", "aria-label": `Practice proof for skill ${skill.n}: ${skill.name}` },
      });
      proveBtn.addEventListener("click", () => this.plugin.startSprint(skill.n));

      const quiz = tools.createEl("button", {
        cls: "qed-icon-btn",
        attr: { type: "button", "aria-label": `Quiz me on skill ${skill.n}` },
      });
      setIcon(quiz, "dices");
      quiz.addEventListener("click", () =>
        this.plugin.startQuiz((l) => skill.lectures.includes(l.number), `Skill ${skill.n}: ${skill.name}`)
      );
    }

    const off = panel.createDiv({ cls: "qed-skill is-off" });
    off.createSpan({ cls: "qed-skill-num", text: "8" });
    const offBody = off.createDiv({ cls: "qed-skill-body" });
    offBody.createDiv({ cls: "qed-skill-title", text: "Computability" });
    offBody.createDiv({ cls: "qed-muted", text: "\u201cNO COMPUTABILITY\u201d: L25 and L26 are not on the final" });
  }

  /* ----- proof chain (M1..M8 without L27 + L27 capstone) ----- */

  renderChain(panel, modules, progress, l27) {
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "The proof chain" });
    const totalCount = modules.reduce((n, m) => n + m.lectures.length, 0) + (l27 ? 1 : 0);
    head.createSpan({ cls: "qed-panel-hint", text: `${totalCount} lectures · click a station` });
    const lastPath = this.plugin.data.last && this.plugin.data.last.path;

    for (const mod of modules) {
      const row = panel.createDiv({ cls: "qed-module" });
      const lp = mod.lectures.map((l) => progress.get(l.file.path));
      const pct = lp.reduce((n, p) => n + p.score, 0) / Math.max(1, lp.length);
      this.ring(row.createDiv({ cls: "qed-ring" }), pct, `M${mod.number}`);

      const body = row.createDiv({ cls: "qed-module-body" });
      const name = body.createDiv({ cls: "qed-module-name" });
      name.createSpan({ text: mod.name });
      const got = lp.reduce((n, p) => n + p.got, 0);
      const total = lp.reduce((n, p) => n + p.total, 0);
      name.createSpan({ cls: "qed-module-count", text: `${got}/${total}` });

      const track = body.createDiv({ cls: "qed-track" });
      mod.lectures.forEach((lecture) => {
        const p = progress.get(lecture.file.path);
        const station = track.createEl("button", {
          cls: `qed-station is-${p.status}`,
          text: String(lecture.number),
          attr: { type: "button" },
        });
        if (lecture.file.path === lastPath) station.addClass("is-here");
        if (p.total && !p.mastered) station.style.setProperty("--qed-fill", `${Math.round((p.got / p.total) * 100)}%`);
        const off = OFF_FINAL.has(lecture.number);
        if (off) station.addClass("is-off");
        station.setAttr(
          "aria-label",
          `${lecture.title}\n${p.got}/${p.total} self-checks${p.mastered ? " · mastered" : ""}${off ? "\nNot on the final (L27: no computability)" : ""}`
        );
        station.addEventListener("click", (evt) => this.jumpTo(lecture.file.path, !!(evt && (evt.metaKey || evt.ctrlKey))));
      });

      const tools = row.createDiv({ cls: "qed-module-tools" });
      const quiz = tools.createEl("button", {
        cls: "qed-icon-btn",
        attr: { type: "button", "aria-label": `Quiz me on module ${mod.number}` },
      });
      setIcon(quiz, "dices");
      quiz.addEventListener("click", () =>
        this.plugin.startQuiz((l) => l.module === mod.number, `Module ${mod.number}: ${mod.name}`)
      );
      if (mod.quizHeading) {
        const sheet = tools.createEl("button", {
          cls: "qed-icon-btn",
          attr: { type: "button", "aria-label": `Open Quiz ${mod.number} in Module Quizzes` },
        });
        setIcon(sheet, "list-checks");
        sheet.addEventListener("click", () => this.jumpTo(`Module Quizzes#${mod.quizHeading}`));
      }
    }

    if (l27) {
      const p27 = progress.get(l27.file.path) || { got: 0, total: 0, mastered: false, status: "none" };
      const cap = panel.createDiv({ cls: "qed-l27-capstone" });
      const capBtn = cap.createEl("button", {
        cls: `qed-station is-${p27.status}${l27.file.path === lastPath ? " is-here" : ""}`,
        text: "27",
        attr: { type: "button", "aria-label": `${l27.title}\n${p27.got}/${p27.total} self-checks` },
      });
      capBtn.addEventListener("click", (evt) => this.jumpTo(l27.file.path, !!(evt && (evt.metaKey || evt.ctrlKey))));
      const capInfo = cap.createDiv({ cls: "qed-l27-info" });
      const capLink = capInfo.createEl("a", { cls: "qed-link", text: "L27 Final Exam Review (Capstone)", attr: { href: "#" } });
      capLink.addEventListener("click", (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        this.jumpTo(l27.file.path, !!(evt && (evt.metaKey || evt.ctrlKey)));
      });
      capInfo.createDiv({ cls: "qed-muted", text: `${p27.got}/${p27.total} self-checks · unbundled from Module 8` });
    }

    const legend = panel.createDiv({ cls: "qed-legend" });
    for (const [cls, text] of [
      ["none", "not started"],
      ["progress", "in progress"],
      ["mastered", "mastered"],
      ["here", "you were here"],
      ["off", "not on the final"],
    ]) {
      const item = legend.createSpan({ cls: "qed-legend-item" });
      item.createSpan({ cls: `qed-dot is-${cls}` });
      item.createSpan({ text });
    }
  }

  ring(el, pct, label) {
    const r = 19;
    const c = 2 * Math.PI * r;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 48 48");
    const track = document.createElementNS(ns, "circle");
    track.setAttribute("class", "qed-ring-track");
    const arc = document.createElementNS(ns, "circle");
    arc.setAttribute("class", "qed-ring-arc");
    for (const circle of [track, arc]) {
      circle.setAttribute("cx", "24");
      circle.setAttribute("cy", "24");
      circle.setAttribute("r", String(r));
    }
    arc.setAttribute("stroke-dasharray", `${(c * pct).toFixed(2)} ${c.toFixed(2)}`);
    svg.append(track);
    if (pct > 0.004) svg.append(arc);
    el.appendChild(svg);
    el.createSpan({ cls: "qed-ring-label", text: label });
    el.setAttr("aria-label", `${Math.round(pct * 100)}% of module`);
  }

  /* ----- actions (Next moves) ----- */

  renderActions(panel, lectures, mode) {
    panel.createDiv({ cls: "qed-panel-head" }).createSpan({ cls: "qed-panel-title", text: "Next moves" });
    const grid = panel.createDiv({ cls: "qed-actions" });
    const action = (icon, title, sub, onClick, extraCls) => {
      const btn = grid.createEl("button", {
        cls: `qed-action${extraCls ? ` ${extraCls}` : ""}`,
        attr: { type: "button" },
      });
      setIcon(btn.createSpan({ cls: "qed-action-icon" }), icon);
      const text = btn.createSpan({ cls: "qed-action-text" });
      text.createSpan({ cls: "qed-action-title", text: title });
      text.createSpan({ cls: "qed-action-sub", text: sub });
      btn.addEventListener("click", onClick);
    };

    const due = this.plugin.dueReviews();
    const weak = this.plugin.nextWeakSkill();
    const minutes = this.plugin.data.settings.practiceMinutes;
    const patchCount = (this.plugin.data.notesPatches || []).length;

    if (this.plugin.data.activeSitting) {
      action(
        "play",
        `Resume sitting: ${this.plugin.data.activeSitting.paper}`,
        "Continue your timed 5-question blind sitting",
        () => this.plugin.startExamSitting(this.plugin.data.activeSitting.paper),
        "is-primary"
      );
    } else if (due.length > 0) {
      action(
        "rotate-ccw",
        `Clear due reviews (${due.length})`,
        "Spaced retrieval queue · overdue items first",
        () => this.plugin.startDueReviews(),
        "is-primary is-due"
      );
    } else if (mode === "final") {
      action(
        "pen-tool",
        `Next weak skill: Skill ${weak.n}`,
        `${weak.name} (${weak.readiness.label}) · 30m Proof Studio sprint`,
        () => this.plugin.startSprint(weak.n),
        "is-primary"
      );
    } else {
      const last = this.plugin.data.last && this.app.vault.getAbstractFileByPath(this.plugin.data.last.path);
      if (last instanceof TFile) {
        action("play", "Continue", last.basename, () => this.jumpTo(last.path), "is-primary");
      } else if (lectures[0]) {
        action("play", "Start", lectures[0].title, () => this.jumpTo(lectures[0].file.path), "is-primary");
      }
    }

    action(
      "timer",
      "Official practice final",
      `${minutes} min blind sitting · zero spoilers`,
      () => this.plugin.startExamSitting("Practice Final Walkthrough")
    );
    action(
      "file-pen-line",
      "Mock final",
      `${minutes} min blind sitting · unofficial`,
      () => this.plugin.startExamSitting("Practice Final Exam")
    );
    action(
      "zap",
      "Micro-Drills",
      "15 review-session drills (D1–D15)",
      () => this.jumpTo("Final Exam Micro-Drills")
    );
    action(
      "dices",
      "Quiz me",
      "final-scope self-checks (L01–L24, L27)",
      () => this.plugin.startQuiz(null)
    );
    action(
      "messages-square",
      "Ask Math-Brain",
      "chat with the brain · answers cite the notes",
      () => this.plugin.activateChat({ focus: true })
    );
    action(
      "notebook-pen",
      patchCount ? `Notes sheet (${patchCount})` : "Notes sheet",
      patchCount ? `${patchCount} pinned patches · double-sided page` : "build your one double-sided page",
      () => this.jumpTo("Notes Sheet Guide")
    );
    action("wrench", "Proof Toolkit", "proof templates & rubric checklists", () => this.jumpTo("Proof Techniques Toolkit"));
    action("sigma", "Formula sheet", "counting, recurrences, graphs", () => this.jumpTo("Notation and Formula Sheet"));
    action("library", "Exam Question Bank", "38 final-scope questions (Q45–Q78, Q84–Q87)", () => this.jumpTo("Exam Question Bank"));
  }

  /* ----- Spot the Flaw (active-recall trap card, local re-render) ----- */

  async renderTrap(panel, mode) {
    panel.empty();
    if (this.trapChild) this.removeChild(this.trapChild);
    this.trapChild = this.addChild(new Component());

    const effectiveMode = mode || (this.plugin.data.settings.homeMode === "full" ? "full" : "final");
    const allTraps = await this.plugin.course.misconceptions();
    const traps = effectiveMode === "final" ? allTraps.filter((t) => !t.offFinal) : allTraps;

    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Spot the flaw" });
    if (!traps.length) {
      panel.createDiv({ cls: "qed-muted", text: "Misconception Catalog not found." });
      return;
    }

    const index = (hashString(dayKey()) + this.trapOffset) % traps.length;
    const trap = traps[index];

    const another = head.createEl("button", {
      cls: "qed-icon-btn",
      attr: { type: "button", "aria-label": "Another trap" },
    });
    setIcon(another, "refresh-cw");
    another.addEventListener("click", () => {
      this.trapOffset++;
      this.renderTrap(panel, mode);
    });

    const card = panel.createDiv({ cls: "qed-trap-card" });
    card.createDiv({ cls: "qed-trap-id", text: `${trap.id} · module ${trap.moduleNum}` });

    const claimEl = card.createDiv({ cls: "qed-trap-body" });
    await renderMarkdown(this.app, `**${trap.claim}**`, claimEl, trap.path, this.trapChild);

    const explanation = card.createDiv({ cls: "qed-trap-body qed-trap-explanation is-hidden" });
    await renderMarkdown(this.app, trap.body, explanation, trap.path, this.trapChild);
    bindInternalLinks(explanation, (href, nl) => this.jumpTo(href, nl));

    const actions = card.createDiv({ cls: "qed-trap-actions" });
    const revealBtn = actions.createEl("button", {
      cls: "qed-trap-reveal",
      text: "Why does this fail? Reveal",
      attr: { type: "button" },
    });
    let shown = false;
    revealBtn.addEventListener("click", () => {
      shown = !shown;
      explanation.toggleClass("is-hidden", !shown);
      revealBtn.setText(shown ? "Hide explanation" : "Why does this fail? Reveal");
    });

    const pinBtn = actions.createEl("button", {
      cls: "qed-pin-btn",
      text: "Pin to Notes Sheet",
      attr: { type: "button" },
    });
    pinBtn.addEventListener("click", async () => {
      const fix = firstFixLine(trap.body);
      await this.plugin.pinToNotesSheet({
        skill: trapSkillForModule(trap.moduleNum),
        trapId: trap.id,
        questionId: "",
        text: `${trap.claim} — ${fix}`,
      });
      new Notice(`Pinned ${trap.id} to my-work/Notes Sheet Patches.md`);
    });
  }

  /* ----- 4-day study strip (Final focus mode) ----- */

  renderSprintStrip(panel) {
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Final sprint plan" });
    const papers = this.plugin.data.papers || [];
    const lastPaper = papers[papers.length - 1];
    head.createSpan({
      cls: "qed-panel-hint",
      text: lastPaper ? `Last sitting: ${lastPaper.paper} (${lastPaper.totalScore}/100)` : "Retrieval actions per day",
    });

    const strip = panel.createDiv({ cls: "qed-sprint-strip" });
    const today = addDays(new Date(), 0);
    const examAt = new Date(this.plugin.data.settings.examAt);
    const activity = this.plugin.data.activity || {};

    let totalDays = 4;
    let hasUpcomingExam = false;
    if (!isNaN(examAt.getTime())) {
      const examDay = addDays(examAt, 0);
      const diffDays = Math.round((examDay.getTime() - today.getTime()) / DAY_MS);
      if (diffDays >= 1 && diffDays <= 6) {
        totalDays = diffDays + 1;
        hasUpcomingExam = true;
      }
    }

    for (let i = 0; i < totalDays; i++) {
      const day = addDays(today, i);
      const k = dayKey(day);
      const count = activity[k] || 0;
      const isExamDay = hasUpcomingExam && i === totalDays - 1;
      const isTaper = hasUpcomingExam && i === totalDays - 2;
      const isRehearsal = hasUpcomingExam && totalDays >= 4 && i === totalDays - 3;
      const role = isExamDay ? "Exam day" : isTaper ? "Patch & taper" : isRehearsal ? "Rehearsal" : "Drill";
      const label = day.toLocaleDateString(undefined, { weekday: "short", month: "numeric", day: "numeric" });

      const cell = strip.createDiv({
        cls: `qed-sprint-day${i === 0 ? " is-today" : ""}${isExamDay ? " is-exam" : ""}`,
      });
      cell.createDiv({ cls: "qed-sprint-day-date", text: label });
      cell.createDiv({ cls: "qed-sprint-day-role", text: role });
      cell.createDiv({ cls: "qed-sprint-day-count", text: count ? `${count} reps` : "—" });
    }

    const footerLinks = panel.createDiv({ cls: "qed-sprint-links" });
    for (const [label, target] of [
      ["L27 Review", "L27 Final Exam Review"],
      ["Review Pack", "Final Exam Review Pack"],
      ["Notes Patches", `${this.plugin.workStore.workFolder()}/Notes Sheet Patches.md`],
    ]) {
      const a = footerLinks.createEl("a", { cls: "qed-link", text: label, attr: { href: "#" } });
      a.addEventListener("click", (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        this.jumpTo(target, !!(evt && (evt.metaKey || evt.ctrlKey)));
      });
    }
  }

  /* ----- picture of the day (Full course mode) ----- */

  renderPicture(panel) {
    const images = this.plugin.course.folderFiles("infographics", true).sort((a, b) => a.name.localeCompare(b.name));
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Picture of the day" });
    if (!images.length) return;
    const file = images[hashString(`pic-${dayKey()}`) % images.length];
    const prefix = (file.basename.match(/^(L\d{2}|HW\d)/) || [])[1];
    head.createSpan({ cls: "qed-panel-hint", text: prefix || "" });
    const frame = panel.createDiv({ cls: "qed-picture-frame" });
    frame.createEl("img", { attr: { src: this.app.vault.getResourcePath(file), alt: prettyImageName(file.name) } });
    frame.addEventListener("click", () => this.jumpTo(file.path, true));
    const caption = panel.createDiv({ cls: "qed-picture-caption" });
    caption.createSpan({ text: prettyImageName(file.name) });
    if (prefix) {
      const target = prefix.startsWith("L")
        ? this.plugin.course.lectures().find((l) => l.number === Number(prefix.slice(1)))
        : null;
      const link = caption.createEl("a", {
        cls: "qed-link",
        text: target ? `open ${prefix} →` : `open ${prefix} walkthrough →`,
        attr: { href: "#" },
      });
      link.addEventListener("click", (evt) => {
        if (evt && evt.preventDefault) evt.preventDefault();
        this.jumpTo(target ? target.file.path : `${prefix} Walkthrough`);
      });
    }
  }

  /* ----- content areas (Full course mode) ----- */

  renderAreas(panel) {
    panel.createDiv({ cls: "qed-panel-head" }).createSpan({ cls: "qed-panel-title", text: "Content areas" });
    const grid = panel.createDiv({ cls: "qed-areas" });
    for (const area of CONTENT_AREAS) {
      const count = this.plugin.course.folderFiles(area.folder, area.images).length;
      const tile = grid.createEl("button", { cls: "qed-area", attr: { type: "button" } });
      setIcon(tile.createSpan({ cls: "qed-area-icon" }), area.icon);
      tile.createSpan({ cls: "qed-area-count", text: String(count) });
      tile.createSpan({ cls: "qed-area-label", text: area.label });
      tile.addEventListener("click", () => {
        if (area.images) {
          const map = this.plugin.course.findNote("Course Map");
          if (map) this.jumpTo(map.path);
          return;
        }
        const index = this.plugin.course.folderIndex(area.folder);
        if (index) this.jumpTo(index.path);
      });
    }
  }

  /* ----- streak (Full course mode, DST-safe) ----- */

  renderStreak(panel) {
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Study streak" });
    head.createSpan({ cls: "qed-panel-hint", text: "last 4 weeks" });
    const grid = panel.createDiv({ cls: "qed-heat" });
    const today = addDays(new Date(), 0);
    const activity = this.plugin.data.activity || {};
    const max = Math.max(1, ...Object.values(activity));
    for (let i = 27; i >= 0; i--) {
      const day = addDays(today, -i);
      const n = activity[dayKey(day)] || 0;
      const level = n === 0 ? 0 : Math.min(4, 1 + Math.floor((n / max) * 3.999));
      const cell = grid.createDiv({ cls: `qed-heat-cell l${level}${i === 0 ? " is-today" : ""}` });
      cell.setAttr("aria-label", `${day.toDateString()}: ${n} retrieval actions`);
    }
    const streak = this.plugin.streak();
    panel.createDiv({
      cls: "qed-muted",
      text: streak ? `${streak}-day streak. Keep the chain unbroken.` : "Grade a proof or answer a self-check to start a streak.",
    });
  }
}

/* ---------- quiz modal ---------- */

class QuizModal extends Modal {
  constructor(plugin, pool, label) {
    super(plugin.app);
    this.plugin = plugin;
    this.pool = Array.isArray(pool) ? pool : [];
    this.label = label || "Final scope";
    this.asked = 0;
    this.correct = 0;
    this.revealed = false;
    this.revealing = false;
    this.includeOffFinal = false;
    this.keyHandler = (evt) => this.onKey(evt);
  }

  onOpen() {
    this.modalEl.addClass("qed-modal");
    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("keydown", this.keyHandler, true);
    }
    this.nextQuestion();
  }

  onClose() {
    if (typeof document !== "undefined" && document.removeEventListener) {
      document.removeEventListener("keydown", this.keyHandler, true);
    }
    if (this.component) this.component.unload();
    this.contentEl.empty();
  }

  onKey(evt) {
    if (!evt || evt.metaKey || evt.ctrlKey || evt.altKey) return;
    const tag = evt.target && evt.target.tagName ? String(evt.target.tagName).toUpperCase() : "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (evt.key === " " && !this.revealed) {
      if (evt.preventDefault) evt.preventDefault();
      this.revealAnswer();
    } else if (this.revealed && evt.key === "1") {
      if (evt.preventDefault) evt.preventDefault();
      this.grade("got");
    } else if (this.revealed && evt.key === "2") {
      if (evt.preventDefault) evt.preventDefault();
      this.grade("again");
    }
  }

  pick() {
    const now = Date.now();
    const hasInScope = this.pool.some((x) => !OFF_FINAL.has(x.lecture.number));
    const filtered = !this.includeOffFinal && hasInScope
      ? this.pool.filter((x) => !OFF_FINAL.has(x.lecture.number))
      : this.pool;
    const cooled = filtered.filter((x) => x !== this.currentItem && (!x.lastAskedAt || now - x.lastAskedAt >= QUIZ_COOLDOWN_MS));
    const candidates = cooled.length ? cooled : filtered.filter((x) => x !== this.currentItem);
    const active = candidates.length ? candidates : filtered;

    const weight = (item) => {
      if (item.mark === "again") return 4;
      if (item.mark === "got") return 0.4;
      return 1; // Equal baseline weight (no 2.5x visited bias toward L01)
    };
    return pickWeighted(active, weight);
  }

  async nextQuestion() {
    this.currentItem = this.pick();
    this.revealed = false;
    this.revealing = false;
    if (this.component) this.component.unload();
    this.component = new Component();
    this.component.load();
    if (!this.currentItem) {
      this.contentEl.empty();
      this.contentEl.createDiv({ cls: "qed-muted", text: "No questions available." });
      return;
    }
    const { lecture, check } = this.currentItem;
    const el = this.contentEl;
    el.empty();

    const head = el.createDiv({ cls: "qed-quiz-head" });
    head.createSpan({ cls: "qed-quiz-scope", text: `Quiz me · ${this.label}` });
    head.createSpan({ cls: "qed-quiz-score", text: this.asked ? `${this.correct}/${this.asked} solid` : "" });

    const source = el.createDiv({ cls: "qed-quiz-source" });
    const link = source.createEl("a", {
      cls: "qed-link",
      text: `${lecture.title} · Self-check ${check.id}`,
      attr: { href: "#" },
    });
    link.addEventListener("click", (evt) => {
      if (evt && evt.preventDefault) evt.preventDefault();
      this.close();
      this.plugin.openNoteCard(`${lecture.file.basename}#Self-check`);
    });

    const prompt = el.createDiv({ cls: "qed-quiz-prompt" });
    await renderMarkdown(this.app, check.prompt, prompt, lecture.file.path, this.component);
    bindInternalLinks(prompt, (href, nl) => {
      this.close();
      this.plugin.openNoteCard(href, { newLeaf: nl });
    });

    this.answerEl = el.createDiv({ cls: "qed-quiz-answer" });
    this.answerEl.createDiv({ cls: "qed-muted", text: "Work it out on paper first. Then reveal." });

    // Optional typed answer: it unlocks Math-Brain feedback after the reveal and is never required.
    this.typedAnswer = "";
    this.quizReview = null;
    this.quizReviewError = null;
    this.quizGrading = false;
    const canReview = this.plugin.brainClient && this.plugin.brainClient.isAvailable();
    if (canReview) {
      this.typedEl = el.createEl("textarea", {
        cls: "qed-quiz-typed",
        attr: { rows: "3", placeholder: "Optional: type your answer here to get Math-Brain feedback after the reveal.", "aria-label": "Your answer (optional)" },
      });
      this.typedEl.addEventListener("input", () => {
        this.typedAnswer = this.typedEl.value;
      });
    }

    const buttons = el.createDiv({ cls: "qed-quiz-buttons" });
    const studioBtn = buttons.createEl("button", {
      cls: "qed-prove-btn",
      text: "✎ Open in Proof Studio",
      attr: { type: "button" },
    });
    studioBtn.addEventListener("click", () => this.openInStudio());

    this.revealBtn = buttons.createEl("button", {
      cls: "mod-cta",
      text: "Reveal answer  (space)",
      attr: { type: "button" },
    });
    this.revealBtn.addEventListener("click", () => this.revealAnswer());
  }

  openInStudio() {
    if (!this.currentItem) return;
    const { lecture, check } = this.currentItem;
    const q = {
      id: `SC-L${pad2(lecture.number)}-${check.id}`,
      title: `${lecture.title} · ${check.id}`,
      heading: "Self-check",
      prompt: check.prompt,
      skeleton: "",
      solution: check.answer || "",
      skill: this.plugin.skillForLecture(lecture.number),
      rubric: "non-induction-proof",
      rubricId: "non-induction-proof",
      maxScore: 10,
      provenance: "unofficial",
      offFinal: OFF_FINAL.has(lecture.number),
      sourcePath: lecture.file.path,
      sourceBasename: lecture.file.basename,
      kind: "self-check",
    };
    this.close();
    this.plugin.openStudio(q);
  }

  async revealAnswer() {
    if (this.revealed || this.revealing || !this.currentItem) return;
    this.revealing = true;
    const { lecture, check } = this.currentItem;
    this.answerEl.empty();
    this.answerEl.addClass("is-revealed");
    await renderMarkdown(
      this.app,
      check.answer || "_No answer recorded in the note._",
      this.answerEl,
      lecture.file.path,
      this.component
    );
    bindInternalLinks(this.answerEl, (href, nl) => {
      this.close();
      this.plugin.openNoteCard(href, { newLeaf: nl });
    });
    const buttons = this.revealBtn.parentElement;
    buttons.empty();
    const studioBtn = buttons.createEl("button", {
      cls: "qed-prove-btn",
      text: "✎ Open in Proof Studio",
      attr: { type: "button" },
    });
    studioBtn.addEventListener("click", () => this.openInStudio());
    const got = buttons.createEl("button", {
      cls: "mod-cta qed-got",
      text: "✓ Got it  (1)",
      attr: { type: "button" },
    });
    got.addEventListener("click", () => this.grade("got"));
    const again = buttons.createEl("button", {
      cls: "qed-again",
      text: "↺ Not yet  (2)",
      attr: { type: "button" },
    });
    again.addEventListener("click", () => this.grade("again"));
    if (String(this.typedAnswer || "").trim()) {
      if (this.typedEl && typeof this.typedEl.setAttr === "function") this.typedEl.setAttr("readonly", "true");
      this.reviewEl = this.answerEl.createDiv({ cls: "qed-quiz-review" });
      this._drawQuizReview();
    }
    this.revealed = true;
    this.revealing = false;
    if (typeof got.focus === "function") got.focus();
  }

  quizGradePacket() {
    const { lecture, check } = this.currentItem;
    return {
      id: `SC-L${pad2(lecture.number)}-${check.id}`,
      title: `${lecture.title} · Self-check ${check.id}`,
      skill: this.plugin.skillForLecture(lecture.number),
      prompt: check.prompt,
      solution: check.answer || "",
      provenance: "unofficial",
      sourcePath: lecture.file.path,
      rubric: QUIZ_RUBRIC,
      maxScore: QUIZ_RUBRIC.maxPoints,
      answerLines: String(this.typedAnswer || "").split("\n").map((l) => l.trim()).filter(Boolean),
      mode: "typed",
    };
  }

  async requestQuizReview() {
    if (!this.currentItem || this.quizGrading || !String(this.typedAnswer || "").trim()) return null;
    this.quizSetup = await this.plugin.brainClient.checkSetup({ force: !!this.quizSetup });
    if (!this.quizSetup.ok) {
      this._drawQuizReview();
      return null;
    }
    this.quizGrading = true;
    this.quizReviewError = null;
    this._drawQuizReview();
    try {
      this.quizReview = await this.plugin.brainClient.grade(this.quizGradePacket());
    } catch (err) {
      this.quizReviewError = (err && err.message) || String(err);
      if (this.plugin.brainClient.noteRuntimeError(err)) this.quizSetup = this.plugin.brainClient.setup;
    }
    this.quizGrading = false;
    this._drawQuizReview();
    return this.quizReview;
  }

  _drawQuizReview() {
    const box = this.reviewEl;
    if (!box) return;
    box.empty();
    const head = box.createDiv({ cls: "qed-review-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Math-Brain review" });
    const btn = head.createEl("button", {
      cls: "qed-icon-btn qed-review-btn",
      text: this.quizGrading ? "Grading…" : this.quizReview ? "Grade again" : "Get Math-Brain feedback",
      attr: { type: "button", "aria-busy": this.quizGrading ? "true" : "false" },
    });
    btn.disabled = this.quizGrading;
    btn.addEventListener("click", () => this.requestQuizReview());
    if (this.quizSetup && !this.quizSetup.ok) {
      renderSetupHelp(box, this.quizSetup, { compact: true, onRecheck: () => this.requestQuizReview(), onSettings: () => this.plugin.openSettings() });
      return;
    }
    if (this.quizGrading) {
      const status = box.createDiv({ cls: "qed-muted qed-grade-status" });
      if (this._gradeTick) this._gradeTick();
      this._gradeTick = this.plugin.brainClient.startGradeTicker(status);
      return;
    }
    if (this._gradeTick) {
      this._gradeTick();
      this._gradeTick = null;
    }
    if (this.quizReviewError) box.createDiv({ cls: "qed-chat-error", attr: { role: "alert" }, text: this.quizReviewError });
    if (!this.quizReview) {
      box.createDiv({ cls: "qed-muted", text: "Grades your typed answer out of 10 (answer, justification, precision) with a comment per item. Then mark Got it or Not yet yourself." });
      return;
    }
    const body = box.createDiv({ cls: "qed-review-body" });
    const { lecture } = this.currentItem;
    renderMarkdown(this.app, this.plugin.brainClient.reviewMarkdown(this.quizReview), body, lecture.file.path, this.component).then(() =>
      bindInternalLinks(body, (href, nl) => {
        this.close();
        this.plugin.openNoteCard(href, { newLeaf: nl });
      })
    );
  }

  grade(mark) {
    if (!this.currentItem) return;
    const { lecture, check } = this.currentItem;
    this.asked++;
    if (mark === "got") this.correct++;
    this.currentItem.mark = mark;
    this.currentItem.lastAskedAt = Date.now();
    this.plugin.data.quizAnswered = (this.plugin.data.quizAnswered || 0) + 1;
    this.plugin.setCheck(lecture.file.path, check.id, mark);
    this.nextQuestion();
  }
}

/* ---------- per-lecture tracker modal ---------- */

class LectureModal extends Modal {
  constructor(plugin, lecture) {
    super(plugin.app);
    this.plugin = plugin;
    this.lecture = lecture;
    this.component = null;
  }

  async onOpen() {
    this.modalEl.addClass("qed-modal");
    await this.drawList();
  }

  onClose() {
    if (this.component) {
      this.component.unload();
      this.component = null;
    }
    this.contentEl.empty();
  }

  async drawList() {
    const { lecture, plugin } = this;
    if (this.component) this.component.unload();
    this.component = new Component();
    this.component.load();

    const el = this.contentEl;
    el.empty();
    const checks = await plugin.course.selfChecks(lecture.file);
    const state = plugin.lectureState(lecture.file.path);
    const p = await plugin.lectureProgress(lecture);

    const head = el.createDiv({ cls: "qed-quiz-head" });
    head.createSpan({ cls: "qed-quiz-scope", text: lecture.title });
    head.createSpan({ cls: "qed-quiz-score", text: `${p.got}/${p.total} solid${p.mastered ? " · mastered ∎" : ""}` });

    const list = el.createDiv({ cls: "qed-checklist" });
    for (const check of checks) {
      const row = list.createDiv({ cls: "qed-check-row" });
      const chip = row.createEl("button", { cls: "qed-chip", attr: { type: "button" } });
      chip.dataset.path = lecture.file.path;
      chip.dataset.check = check.id;
      plugin.paintChip(chip);
      chip.addEventListener("click", async () => {
        const next = { undefined: "got", got: "again", again: undefined }[state.checks[check.id]];
        plugin.setCheck(lecture.file.path, check.id, next);
        await this.drawList();
      });
      const text = row.createDiv({ cls: "qed-check-text" });
      await renderMarkdown(this.app, `**${check.id}.** ${check.prompt}`, text, lecture.file.path, this.component);
      bindInternalLinks(text, (href, nl) => {
        this.close();
        plugin.openNoteCard(href, { newLeaf: nl });
      });
    }

    const buttons = el.createDiv({ cls: "qed-quiz-buttons" });
    const quiz = buttons.createEl("button", { cls: "mod-cta", text: "Quiz me on this lecture", attr: { type: "button" } });
    quiz.addEventListener("click", () => {
      this.close();
      plugin.startQuiz((l) => l.file.path === lecture.file.path, lecture.title);
    });
    const mastered = buttons.createEl("button", {
      text: p.mastered ? "Unmark mastered" : "Mark mastered ∎",
      attr: { type: "button" },
    });
    mastered.addEventListener("click", async () => {
      plugin.toggleMastered(lecture.file.path);
      await this.drawList();
    });
  }
}

/* ---------- safe timer control modal ---------- */

class TimerModal extends Modal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.armed = false;
  }

  onOpen() {
    this.modalEl.addClass("qed-modal");
    this.draw();
  }

  onClose() {
    this.contentEl.empty();
  }

  draw() {
    const el = this.contentEl;
    el.empty();
    const t = this.plugin.data.timer;
    const head = el.createDiv({ cls: "qed-quiz-head" });
    head.createSpan({ cls: "qed-quiz-scope", text: t ? t.paper || "Exam timer" : "No active timer" });
    if (!t) {
      el.createDiv({ cls: "qed-muted", text: "Start a blind sitting from Q.E.D. Home to run the exam clock." });
      return;
    }
    const paused = t.pausedLeftMs != null;
    const left = paused ? t.pausedLeftMs : Math.max(0, t.endsAt - Date.now());
    const value = el.createDiv({ cls: "qed-countdown-value qed-timer-value" });
    setIcon(value.createSpan({ cls: "qed-timer-icon", attr: { "aria-hidden": "true" } }), paused ? "pause" : "timer");
    value.createSpan({ text: formatDuration(left) });
    el.createDiv({
      cls: "qed-muted",
      text: paused ? "Timer paused. Resume when you are back at your desk." : "Exam clock running. Abandoning requires two clicks.",
    });

    const buttons = el.createDiv({ cls: "qed-quiz-buttons" });
    const toggleBtn = buttons.createEl("button", {
      cls: "mod-cta",
      text: paused ? "Resume timer" : "Pause timer",
      attr: { type: "button" },
    });
    toggleBtn.addEventListener("click", () => {
      if (paused) this.plugin.resumeTimer();
      else this.plugin.pauseTimer();
      this.draw();
    });

    const resumeSitting = buttons.createEl("button", { cls: "qed-icon-btn", text: "Resume sitting", attr: { type: "button" } });
    resumeSitting.addEventListener("click", () => {
      this.close();
      this.plugin.startExamSitting(t.paper || "Practice Final Walkthrough");
    });

    const abandon = buttons.createEl("button", {
      cls: "qed-again",
      text: this.armed ? "Click again to abandon" : "Abandon timer",
      attr: { type: "button" },
    });
    abandon.addEventListener("click", () => {
      if (!this.armed) {
        this.armed = true;
        this.draw();
        return;
      }
      this.plugin.stopTimer(true);
      this.close();
    });
  }
}

/* ---------- due spaced-review queue modal ---------- */

class DueReviewModal extends Modal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
  }

  onOpen() {
    this.modalEl.addClass("qed-modal");
    this.draw();
  }

  onClose() {
    this.contentEl.empty();
  }

  draw() {
    const el = this.contentEl;
    el.empty();
    const due = this.plugin.dueReviews();
    const head = el.createDiv({ cls: "qed-quiz-head" });
    head.createSpan({ cls: "qed-quiz-scope", text: `Due spaced reviews (${due.length})` });

    if (!due.length) {
      el.createDiv({ cls: "qed-muted", text: "All caught up! Nothing is overdue in your 4-day review queue." });
      return;
    }

    const list = el.createDiv({ cls: "qed-checklist" });
    for (const item of due) {
      const row = list.createDiv({ cls: "qed-check-row qed-due-row" });
      const info = row.createDiv({ cls: "qed-due-info" });
      const skillText = item.skill >= 1 && item.skill <= 7 ? `Skill ${item.skill}` : "Course";
      info.createDiv({ text: `${item.key} · ${skillText} · stage ${item.stage + 1}/4` });
      info.createDiv({
        cls: "qed-muted",
        text: `${item.kind === "drill" ? "Proof Studio drill" : "Lecture self-check"} · ${item.lapses || 0} lapse(s)`,
      });
      const goBtn = row.createEl("button", { cls: "qed-prove-btn", text: "Review →", attr: { type: "button" } });
      goBtn.addEventListener("click", () => this.launchItem(item));
    }

    const buttons = el.createDiv({ cls: "qed-quiz-buttons" });
    const startBtn = buttons.createEl("button", {
      cls: "mod-cta",
      text: "Start most overdue item",
      attr: { type: "button" },
    });
    startBtn.addEventListener("click", () => this.launchItem(due[0]));
  }

  async launchItem(item) {
    this.close();
    if (item.kind === "drill") {
      const [scope, bank, pf, mock] = await Promise.all([
        this.plugin.course.finalScopeQuestions(),
        this.plugin.course.bankQuestions(),
        this.plugin.course.practicePaperQuestions("Practice Final Walkthrough"),
        this.plugin.course.practicePaperQuestions("Practice Final Exam"),
      ]);
      const all = [...scope, ...bank, ...pf, ...mock];
      const found = all.find((q) => q.id === item.key);
      if (found) {
        await this.plugin.openStudio(found);
        return;
      }
      new Notice(`Could not find question ${item.key}.`);
      return;
    }

    // Lecture self-check due item -> scoped QuizModal
    const targetPath = item.path;
    const pool = await this.plugin.quizPool((l) => !targetPath || l.file.path === targetPath);
    const matching = pool.filter((p) => p.check.id === item.key || p.mark === "again");
    new QuizModal(this.plugin, matching.length ? matching : pool, "Due self-checks").open();
  }
}

/* ---------- settings ---------- */

/* ---------- Math-Brain chat: Claude Code as a read-only tutor on this vault ---------- */

/** Base64 for an ArrayBuffer or typed array: the form the Claude API takes a picture in. */
function bytesToBase64(data) {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data || 0);
  if (typeof Buffer !== "undefined" && typeof Buffer.from === "function") {
    return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString("base64");
  }
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

/**
 * Decode a picture and, when its long edge is beyond what the model sees anyway, redraw it smaller,
 * so a 5K screenshot is a quick upload instead of a slow one. GIFs are left alone (redrawing would
 * drop the animation) and so is anything the runtime cannot decode. Null outside a browser.
 */
async function shrinkImage(bytes, mime) {
  if (typeof createImageBitmap !== "function" || typeof Blob === "undefined" || typeof OffscreenCanvas === "undefined") return null;
  let bitmap;
  try {
    bitmap = await createImageBitmap(new Blob([bytes], { type: mime }));
  } catch (_err) {
    return null;
  }
  const { width, height } = bitmap;
  const edge = Math.max(width, height);
  if (mime === "image/gif" || edge <= CHAT_IMAGE_MAX_EDGE) {
    if (bitmap.close) bitmap.close();
    return { bytes, mime, width, height };
  }
  const k = CHAT_IMAGE_MAX_EDGE / edge;
  const w = Math.max(1, Math.round(width * k));
  const h = Math.max(1, Math.round(height * k));
  const canvas = new OffscreenCanvas(w, h);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    if (bitmap.close) bitmap.close();
    return { bytes, mime, width, height };
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  if (bitmap.close) bitmap.close();
  const outMime = mime === "image/png" ? "image/png" : "image/jpeg";
  const blob = await canvas.convertToBlob(outMime === "image/png" ? { type: outMime } : { type: outMime, quality: 0.9 });
  return { bytes: new Uint8Array(await blob.arrayBuffer()), mime: outMime, width: w, height: h };
}

/**
 * One pasted, dropped or picked picture made ready for a chat turn: an accepted type, shrunk when
 * huge, under the API's 5 MB cap, with the base64 the request needs. `{ error }` says why not.
 */
async function prepareChatImage(file) {
  const mime = String((file && file.type) || "").toLowerCase();
  if (!CHAT_IMAGE_TYPES[mime]) return { error: "Only PNG, JPEG, GIF or WebP pictures can be sent to Math-Brain." };
  if (!file || typeof file.arrayBuffer !== "function") return { error: "That picture could not be read." };
  let bytes;
  try {
    bytes = new Uint8Array(await file.arrayBuffer());
  } catch (_err) {
    return { error: "That picture could not be read." };
  }
  if (!bytes.byteLength) return { error: "That picture is empty." };
  let outMime = mime;
  let width = 0;
  let height = 0;
  const shrunk = await shrinkImage(bytes, mime);
  if (shrunk) ({ bytes, mime: outMime, width, height } = shrunk);
  if (bytes.byteLength > CHAT_IMAGE_MAX_BYTES) {
    return { error: "That picture is over 5 MB even after shrinking. Crop it or take a smaller screenshot." };
  }
  const ext = CHAT_IMAGE_TYPES[outMime];
  const rawName = String((file && file.name) || "").trim();
  const name = rawName ? `${rawName.replace(/\.[^.]+$/, "")}.${ext}` : `pasted.${ext}`;
  return { name, mime: outMime, ext, bytes, base64: bytesToBase64(bytes), width, height };
}

/**
 * Runs one `claude -p` process per turn and keeps the conversation going with --resume.
 * Desktop only (needs child_process). The brain is preloaded through the system prompt
 * (SKILL.md's Study Tutor Mode) and the working directory (the repo's CLAUDE.md), and the
 * child may only Read/Grep/Glob inside the vault and the brain folder.
 */
class MathBrainClient {
  constructor(plugin) {
    this.plugin = plugin;
    this.app = plugin.app;
    this.child = null;
    this._resolved = null;
    this.spawnImpl = null; // test hook: (file, args, options) => ChildProcess-like
  }

  get settings() {
    const s = this.plugin.data && this.plugin.data.settings;
    return Object.assign({}, DEFAULT_CHAT_SETTINGS, (s && s.chat) || {});
  }

  isAvailable() {
    return !!(Platform && Platform.isDesktopApp);
  }

  _node(name) {
    try {
      return require(name);
    } catch (_err) {
      return null;
    }
  }

  _exists(p) {
    const fs = this._node("fs");
    try {
      return !!(fs && p && fs.existsSync(p));
    } catch (_err) {
      return false;
    }
  }

  vaultPath() {
    const adapter = this.app.vault && this.app.vault.adapter;
    if (!adapter) return "";
    if (typeof adapter.getBasePath === "function") return String(adapter.getBasePath() || "");
    return adapter.basePath ? String(adapter.basePath) : "";
  }

  /** Where SKILL.md lives: the setting, this repo (vault/../..), the installed skill, else the vault alone. */
  brainRoot() {
    const path = this._node("path");
    const os = this._node("os");
    const vault = this.vaultPath();
    const candidates = [];
    const custom = String(this.settings.brainRoot || "").trim();
    if (custom) candidates.push({ dir: custom, how: "setting" });
    if (path && vault) candidates.push({ dir: path.resolve(vault, "..", ".."), how: "repo" });
    if (path && os) candidates.push({ dir: path.join(os.homedir(), ".claude", "skills", BRAIN_SKILL_FOLDER), how: "installed skill" });
    for (const c of candidates) {
      const skillPath = path ? path.join(c.dir, "SKILL.md") : null;
      if (skillPath && this._exists(skillPath)) return Object.assign({ skillPath }, c);
    }
    return { dir: vault, how: "vault", skillPath: null };
  }

  absoluteVaultPath(rel) {
    const base = this.vaultPath().replace(/[\\/]+$/, "");
    const clean = String(rel || "").replace(/^[\\/]+/, "");
    return base ? `${base}/${clean}` : clean;
  }

  /** Obsidian launched from Finder has a bare PATH; these are where Claude Code usually lands. */
  extraPathDirs() {
    const path = this._node("path");
    const os = this._node("os");
    const home = os ? os.homedir() : "";
    const dirs = ["/opt/homebrew/bin", "/usr/local/bin"];
    if (path && home) {
      dirs.push(path.join(home, ".local", "bin"), path.join(home, ".claude", "local"), path.join(home, ".npm-global", "bin"));
    }
    return dirs;
  }

  resolveCommand() {
    if (this._resolved) return this._resolved;
    const command = String(this.settings.command || "claude").trim() || "claude";
    const path = this._node("path");
    const extra = this.extraPathDirs();
    const env = Object.assign({}, typeof process !== "undefined" ? process.env : {});
    env.PATH = [...extra, env.PATH || ""].filter(Boolean).join(path ? path.delimiter : ":");
    let resolvedPath = null;
    if (command.includes("/")) {
      if (this._exists(command)) resolvedPath = command;
    } else {
      const cp = this._node("child_process");
      const shell = (env.SHELL && String(env.SHELL)) || "/bin/zsh";
      if (cp && typeof cp.spawnSync === "function") {
        try {
          const quoted = `'${command.replace(/'/g, `'\\''`)}'`;
          const probe = cp.spawnSync(shell, ["-lc", `command -v ${quoted}`], { encoding: "utf8", timeout: 4000, env });
          const line = probe && probe.stdout ? String(probe.stdout).trim().split("\n").pop() : "";
          if (line && line.startsWith("/") && this._exists(line)) resolvedPath = line;
        } catch (_err) {
          // fall through to the probe list
        }
      }
      if (!resolvedPath && path) {
        for (const dir of extra) {
          const p = path.join(dir, command);
          if (this._exists(p)) {
            resolvedPath = p;
            break;
          }
        }
      }
    }
    this._resolved = { command, path: resolvedPath, env };
    return this._resolved;
  }

  forgetResolved() {
    this._resolved = null;
  }

  /** Run the resolved command briefly (no prompt, no model) and collect its output. */
  _runQuick(args, timeoutMs = 10000) {
    return new Promise((resolve) => {
      const resolved = this.resolveCommand();
      const spawn = this.spawnImpl || (this._node("child_process") || {}).spawn;
      if (!resolved.path || typeof spawn !== "function") return resolve({ code: -1, stdout: "", stderr: "" });
      let child;
      try {
        child = spawn(resolved.path, args, { env: resolved.env, stdio: ["ignore", "pipe", "pipe"] });
      } catch (err) {
        return resolve({ code: -1, stdout: "", stderr: String((err && err.message) || err) });
      }
      let out = "";
      let errText = "";
      let settled = false;
      const finish = (code) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        resolve({ code, stdout: out, stderr: errText });
      };
      const timer = typeof setTimeout === "function" ? setTimeout(() => {
        try {
          child.kill();
        } catch (_err) {
          // gone
        }
        finish(-2);
      }, timeoutMs) : null;
      if (child.stdout && child.stdout.on) child.stdout.on("data", (c) => (out += String(c)));
      if (child.stderr && child.stderr.on) child.stderr.on("data", (c) => (errText += String(c)));
      child.on("error", () => finish(-1));
      child.on("close", (code) => finish(code == null ? -1 : code));
    });
  }

  /**
   * What Math-Brain needs, checked in order: Obsidian on the desktop, Claude Code on this computer,
   * a signed-in account. Cached until force: true, a settings change, or a runtime "not logged in".
   */
  async checkSetup(opts = {}) {
    if (this.setup && !opts.force) return this.setup;
    if (opts.force) this.forgetResolved();
    const status = { ok: false, stage: "desktop", command: this.settings.command || "claude", path: null, version: "", loggedIn: null, authMethod: "", probeDirs: this.extraPathDirs(), checkedAt: Date.now() };
    if (!this.isAvailable()) return (this.setup = status);
    const resolved = this.resolveCommand();
    status.command = resolved.command;
    status.path = resolved.path;
    if (!resolved.path) {
      status.stage = "command";
      return (this.setup = status);
    }
    const ver = await this._runQuick(["--version"], 8000);
    status.version = (ver.stdout || "").trim().split("\n")[0] || "";
    if (ver.code !== 0 && !status.version) {
      status.stage = "command";
      status.detail = (ver.stderr || "").trim().split("\n").slice(-1)[0] || "";
      return (this.setup = status);
    }
    const auth = await this._runQuick(["auth", "status"], 8000);
    let parsed = null;
    try {
      const text = auth.stdout || "";
      parsed = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
    } catch (_err) {
      parsed = null;
    }
    if (parsed && typeof parsed.loggedIn === "boolean") {
      status.loggedIn = parsed.loggedIn;
      status.authMethod = String(parsed.authMethod || parsed.apiProvider || "");
      if (!parsed.loggedIn) {
        status.stage = "login";
        return (this.setup = status);
      }
    } else {
      // Older Claude Code without `auth status`: do not block; a real turn will report a login problem.
      status.loggedIn = null;
    }
    status.stage = "ok";
    status.ok = true;
    return (this.setup = status);
  }

  /** A runtime error that means the login lapsed flips the cached status so the guide reappears. */
  noteRuntimeError(err) {
    const msg = String((err && err.message) || err || "");
    if (/not logged in|please run \/login|invalid api key|authentication/i.test(msg)) {
      this.setup = Object.assign({}, this.setup || {}, { ok: false, stage: "login", loggedIn: false, checkedAt: Date.now() });
      return true;
    }
    if (/not found/i.test(msg) && /Claude Code/.test(msg)) {
      this.setup = Object.assign({}, this.setup || {}, { ok: false, stage: "command", path: null, checkedAt: Date.now() });
      return true;
    }
    return false;
  }

  notFoundMessage(command) {
    return `Claude Code not found (looked for "${command}"). Install it and run it once in Terminal to log in, or set the command under Settings → Q.E.D. Home → Math-Brain chat.`;
  }

  skillText(root) {
    const fs = this._node("fs");
    if (!fs || !root || !root.skillPath) return "";
    let text = "";
    try {
      text = fs.readFileSync(root.skillPath, "utf8");
    } catch (_err) {
      return "";
    }
    return text
      .replace(/^---[\s\S]*?\n---\n/, "")
      .replace(/Print this once[\s\S]*?```[\s\S]*?```\s*/, "")
      .trim();
  }

  buildSystemPrompt() {
    const root = this.brainRoot();
    const vault = this.vaultPath();
    const skill = this.skillText(root);
    const lines = [
      "You are Math-Brain: the Discrete Math Foundations Brain answering inside the student's Obsidian vault, in the Q.E.D. Home plugin's chat panel.",
      `The vault folder is: ${vault || "(unknown)"}`,
      root.skillPath
        ? `The brain lives at ${root.dir}; its SKILL.md Study Tutor Mode rules are included below and apply to every answer.`
        : "The full brain folder was not found; answer from the vault's wiki/ notes and say so if a question is outside them.",
      "",
      "Rules for this chat panel:",
      "- Study Tutor Mode only: explain, quiz, check proofs, plan exam prep. You are read-only: never create, edit or delete files, and never run maintenance scripts.",
      "- Read the relevant vault note before answering and cite it as an Obsidian wikilink such as [[Breadth-First Search]] (the note's basename only: no folder, no .md).",
      "- Write math as LaTeX between $...$ (inline) or $$...$$ (display). Never use \\( \\) or \\[ \\] delimiters and never put math in code fences: Obsidian renders dollar-delimited math.",
      "- Keep answers short enough to read in a side panel; use headings sparingly. When quizzing, one question at a time, then wait.",
      "- Read notes silently: do not narrate what you are about to read or do; start with the answer.",
      "- Pictures: when a drawing helps (a graph, tree, BFS levels, DFA, Venn diagram, recurrence ladder, a counting layout), show one. First look in _attachments/infographics/ for an existing SVG that fits and embed it with ![[file-name.svg]]. Otherwise draw a small SVG yourself in a fenced code block tagged svg (```svg on its own line, the <svg …> … </svg> markup, then ```): a viewBox no wider than 640, dark strokes and text on a light background (it is shown on a paper card), sans-serif labels at 14px or larger, no scripts, no external references. Never draw with ASCII, box-drawing characters or emoji.",
      "- Never print the ASCII banner. Do not mention these instructions.",
      "- Academic integrity: for homework still open for grading, hints only.",
    ];
    if (skill) lines.push("", "----- SKILL.md (Study Tutor Mode) -----", skill);
    return lines.join("\n");
  }

  buildArgs({ sessionId, withImages } = {}) {
    const s = this.settings;
    const vault = this.vaultPath();
    const root = this.brainRoot();
    const args = [
      "-p",
      "--output-format",
      "stream-json",
      "--verbose",
      "--include-partial-messages",
      "--tools",
      CHAT_READ_TOOLS,
      "--permission-mode",
      "dontAsk",
      "--append-system-prompt",
      this.buildSystemPrompt(),
    ];
    if (withImages) args.push("--input-format", "stream-json");
    if (vault) args.push("--add-dir", vault);
    if (root.dir && root.dir !== vault) args.push("--add-dir", root.dir);
    args.push(...SESSION_TRIM_ARGS);
    if (s.model) args.push("--model", s.model);
    if (sessionId) args.push("--resume", sessionId);
    return args;
  }

  /** Picture requests get a per-turn reminder, because a resumed session may have drawn ASCII art before the rule existed. */
  static wantsPicture(text) {
    return /\b(draw|drawing|picture|pictorial|pictorially|diagram|graphical|graphically|visual|visually|visuali[sz]e|illustrat\w*|sketch|figure|show me)\b/i.test(String(text || ""));
  }

  /** The student's words plus what Obsidian knows: the open note, or the Proof Studio question. */
  composeMessage(text, context, images) {
    const pics = Array.isArray(images) ? images.length : 0;
    const words = String(text || "").trim();
    const parts = [words || (pics ? `(The student sent ${pics === 1 ? "a picture" : `${pics} pictures`} without a message.)` : "")];
    const ctx = [];
    if (pics) {
      ctx.push(
        `${pics === 1 ? "A picture is" : `${pics} pictures are`} attached to this message, pasted into the chat panel. Look at ${
          pics === 1 ? "it" : "them"
        } first. If it shows the student's own work, read it line by line exactly as written and respond to what is there; if it shows a problem, a slide or a note, help with that under the usual rules.`
      );
    }
    if (MathBrainClient.wantsPicture(text)) {
      ctx.push(
        "This asks for a picture: answer with a drawing, not text art. Either embed a fitting vault infographic with ![[file-name.svg]] (the embed itself, not just its path) or draw an SVG inside a ```svg fenced block. Never use ASCII, box-drawing characters or emoji to draw."
      );
    }
    if (context && context.kind === "note") {
      ctx.push(`The student has this note open: ${context.path} (cite it as [[${context.basename}]]).`);
    } else if (context && context.kind === "studio") {
      ctx.push(
        `The student is in Proof Studio on question ${context.id}${context.title ? ` (${context.title})` : ""}, final-exam skill ${context.skill}${
          context.sourcePath ? `, from ${context.sourcePath}` : ""
        }.`
      );
      if (context.prompt) ctx.push(`Question: ${context.prompt}`);
      if (context.committed) {
        ctx.push("They have committed an answer, so the full solution and rubric may be discussed.");
        if (context.committedLines && context.committedLines.length) {
          ctx.push("Their committed lines:", ...context.committedLines.map((l, i) => `L${i + 1}: ${l}`));
        }
      } else {
        ctx.push("They have NOT committed an answer yet: give hints and structure only, never the solution or its key step.");
      }
    }
    if (ctx.length) parts.push("", "[Context from Obsidian]", ...ctx);
    return parts.join("\n");
  }

  /**
   * The stdin line for a turn with pictures: one stream-json user message holding the text and an
   * image block per picture. Plain text input cannot carry an image, so such turns switch input format.
   */
  static imagePacket(text, images) {
    const content = [{ type: "text", text: String(text || "") }];
    for (const im of images || []) {
      if (!im || !im.base64 || !im.mime) continue;
      content.push({ type: "image", source: { type: "base64", media_type: im.mime, data: im.base64 } });
    }
    return `${JSON.stringify({ type: "user", message: { role: "user", content } })}\n`;
  }

  /**
   * Start one turn. Calls onDelta(fullTextSoFar) while streaming, then exactly one of
   * onDone(state) or onError(err, state). Returns the child, or null if nothing started.
   */
  send({ text, context, images, onDelta, onDone, onError }) {
    const noop = () => {};
    onDelta = onDelta || noop;
    onDone = onDone || noop;
    onError = onError || noop;
    if (!this.isAvailable()) {
      onError(new Error("Math-Brain chat needs Obsidian on the desktop, with Claude Code installed."));
      return null;
    }
    if (this.child) {
      onError(new Error("Math-Brain is still answering. Press Stop first."));
      return null;
    }
    const resolved = this.resolveCommand();
    if (!resolved.path) {
      onError(new Error(this.notFoundMessage(resolved.command)));
      return null;
    }
    const sessionId = (this.plugin.data.chat && this.plugin.data.chat.sessionId) || null;
    const pics = Array.isArray(images) ? images.filter((im) => im && im.base64 && im.mime) : [];
    const args = this.buildArgs({ sessionId, withImages: pics.length > 0 });
    const cwd = this.brainRoot().dir || this.vaultPath() || undefined;
    const spawn = this.spawnImpl || (this._node("child_process") || {}).spawn;
    if (typeof spawn !== "function") {
      onError(new Error("This build of Obsidian cannot start external programs."));
      return null;
    }
    const state = { text: "", sawDelta: false, sessionId: null, stderr: "", buffer: "", resultSeen: false, isError: false, errorText: "", stopped: false, costUsd: null, durationMs: null, done: false, args };
    let child;
    try {
      child = spawn(resolved.path, args, { cwd, env: resolved.env, stdio: ["pipe", "pipe", "pipe"] });
    } catch (err) {
      onError(err && err.code === "ENOENT" ? new Error(this.notFoundMessage(resolved.command)) : err, state);
      return null;
    }
    this.child = child;
    state.child = child;
    child.__qedState = state;

    const finish = (err) => {
      if (state.done) return;
      state.done = true;
      if (this.child === child) this.child = null;
      if (err) onError(err, state);
      else onDone(state);
    };

    const appendText = (piece) => {
      if (!piece) return;
      state.text += piece;
      onDelta(state.text);
    };

    const handleEvent = (ev) => {
      if (!ev || typeof ev !== "object") return;
      if (ev.session_id && !state.sessionId) state.sessionId = ev.session_id;
      if (ev.type === "stream_event" && ev.event) {
        const e = ev.event;
        if (e.type === "content_block_start" && e.content_block && e.content_block.type === "text" && state.text && !/\n\n$/.test(state.text)) {
          state.text += "\n\n";
        } else if (e.type === "content_block_delta" && e.delta && e.delta.type === "text_delta") {
          state.sawDelta = true;
          appendText(e.delta.text || "");
        }
      } else if (ev.type === "assistant" && !state.sawDelta && ev.message && Array.isArray(ev.message.content)) {
        const text = ev.message.content.filter((b) => b && b.type === "text").map((b) => b.text || "").join("");
        if (text) appendText((state.text && !/\n\n$/.test(state.text) ? "\n\n" : "") + text);
      } else if (ev.type === "result") {
        state.resultSeen = true;
        if (ev.session_id) state.sessionId = ev.session_id;
        state.isError = !!ev.is_error;
        if (ev.is_error) state.errorText = String(ev.result || ev.error || ev.subtype || "Claude Code reported an error.");
        if (!state.text && typeof ev.result === "string" && !ev.is_error) appendText(ev.result);
        if (typeof ev.total_cost_usd === "number") state.costUsd = ev.total_cost_usd;
        if (typeof ev.duration_ms === "number") state.durationMs = ev.duration_ms;
      }
    };

    const consume = (chunk, flush) => {
      state.buffer += String(chunk || "");
      let idx;
      while ((idx = state.buffer.indexOf("\n")) >= 0) {
        const line = state.buffer.slice(0, idx).trim();
        state.buffer = state.buffer.slice(idx + 1);
        if (line) parseLine(line);
      }
      if (flush && state.buffer.trim()) {
        parseLine(state.buffer.trim());
        state.buffer = "";
      }
    };
    const parseLine = (line) => {
      let ev;
      try {
        ev = JSON.parse(line);
      } catch (_err) {
        return;
      }
      handleEvent(ev);
    };

    if (child.stdout && child.stdout.on) child.stdout.on("data", (chunk) => consume(chunk, false));
    if (child.stderr && child.stderr.on) {
      child.stderr.on("data", (chunk) => {
        state.stderr = (state.stderr + String(chunk)).slice(-8000);
      });
    }
    child.on("error", (err) => {
      finish(err && err.code === "ENOENT" ? new Error(this.notFoundMessage(resolved.command)) : err);
    });
    child.on("close", (code) => {
      consume("", true);
      if (state.stopped) return finish(null);
      if (state.isError) return finish(new Error(state.errorText));
      if (state.resultSeen || code === 0) return finish(null);
      const tail = state.stderr.trim().split("\n").slice(-3).join(" ").trim();
      finish(new Error(`Claude Code exited with code ${code}${tail ? `: ${tail}` : ""}`));
    });
    try {
      const body = this.composeMessage(text, context, pics);
      child.stdin.end(pics.length ? MathBrainClient.imagePacket(body, pics) : body);
    } catch (err) {
      finish(err);
    }
    return child;
  }

  /* ----- grading: one-shot, no session, rubric-anchored ----- */

  /**
   * Run claude -p once (no session) and resolve with { result, total_cost_usd, duration_ms }.
   * Uses stream-json and keeps the last assistant message: the single-JSON output mode fails with
   * "No messages returned from query" whenever a run ends on a denied tool call or a dead end.
   */
  runOnce(args, input, opts = {}) {
    return new Promise((resolve, reject) => {
      if (!this.isAvailable()) return reject(new Error("Math-Brain grading needs Obsidian on the desktop, with Claude Code installed."));
      const resolved = this.resolveCommand();
      if (!resolved.path) return reject(new Error(this.notFoundMessage(resolved.command)));
      const spawn = this.spawnImpl || (this._node("child_process") || {}).spawn;
      if (typeof spawn !== "function") return reject(new Error("This build of Obsidian cannot start external programs."));
      const cwd = this.brainRoot().dir || this.vaultPath() || undefined;
      let child;
      try {
        child = spawn(resolved.path, args, { cwd, env: resolved.env, stdio: ["pipe", "pipe", "pipe"] });
      } catch (err) {
        return reject(err && err.code === "ENOENT" ? new Error(this.notFoundMessage(resolved.command)) : err);
      }
      const state = { buffer: "", lastAssistant: "", result: null, errText: "", settled: false, timedOut: false };
      const timeoutMs = Number(opts.timeoutMs) > 0 ? Number(opts.timeoutMs) : GRADE_TIMEOUT_MS;
      const timer = typeof setTimeout === "function" ? setTimeout(() => {
        state.timedOut = true;
        try {
          child.kill();
        } catch (_err) {
          // already gone
        }
      }, timeoutMs) : null;
      const done = (fn, v) => {
        if (state.settled) return;
        state.settled = true;
        if (timer) clearTimeout(timer);
        fn(v);
      };
      const handle = (ev) => {
        if (!ev || typeof ev !== "object") return;
        if (ev.type === "assistant" && ev.message && Array.isArray(ev.message.content)) {
          const text = ev.message.content.filter((b) => b && b.type === "text").map((b) => b.text || "").join("").trim();
          if (text) state.lastAssistant = text;
        } else if (ev.type === "result") {
          state.result = ev;
        }
      };
      const consume = (chunk, flush) => {
        state.buffer += String(chunk || "");
        let idx;
        while ((idx = state.buffer.indexOf("\n")) >= 0) {
          const line = state.buffer.slice(0, idx).trim();
          state.buffer = state.buffer.slice(idx + 1);
          if (!line) continue;
          try {
            handle(JSON.parse(line));
          } catch (_err) {
            // not JSON
          }
        }
        if (flush && state.buffer.trim()) {
          try {
            handle(JSON.parse(state.buffer.trim()));
          } catch (_err) {
            // not JSON
          }
          state.buffer = "";
        }
      };
      if (child.stdout && child.stdout.on) child.stdout.on("data", (c) => consume(c, false));
      if (child.stderr && child.stderr.on) child.stderr.on("data", (c) => (state.errText = (state.errText + String(c)).slice(-8000)));
      child.on("error", (err) => done(reject, err && err.code === "ENOENT" ? new Error(this.notFoundMessage(resolved.command)) : err));
      child.on("close", (code) => {
        consume("", true);
        if (state.timedOut) return done(reject, new Error(`Grading took longer than ${Math.round(timeoutMs / 60000)} minutes and was stopped. Try again, or pick a faster grading model in settings.`));
        const r = state.result || {};
        const text = state.lastAssistant || (typeof r.result === "string" ? r.result : "");
        if (r.is_error && !text) return done(reject, new Error(String(r.result || r.error || r.subtype || "Claude Code reported an error.")));
        if (!text) {
          const tail = state.errText.trim().split("\n").slice(-3).join(" ").trim();
          return done(reject, new Error(code && code !== 0 ? `Claude Code exited with code ${code}${tail ? `: ${tail}` : ""}` : "Math-Brain returned no review. Try again."));
        }
        done(resolve, { result: text, total_cost_usd: typeof r.total_cost_usd === "number" ? r.total_cost_usd : undefined, duration_ms: r.duration_ms, is_error: !!r.is_error });
      });
      try {
        child.stdin.end(input);
      } catch (err) {
        done(reject, err);
      }
    });
  }

  gradeDepth() {
    return this.settings.gradeDepth === "thorough" ? "thorough" : "fast";
  }

  buildGraderPrompt(depth) {
    const vault = this.vaultPath();
    const abs = (rel) => this.absoluteVaultPath(rel);
    const [insights, toolkit, traps] = GRADER_PRINCIPLE_NOTES;
    const mode = depth || this.gradeDepth();
    const sourcing = mode === "thorough"
      ? [
          `The vault folder is: ${vault || "(unknown)"}. You may only read files (use the exact absolute paths given); never create, edit or delete anything, and never search the web.`,
          "",
          "Before marking, read these two notes with the Read tool and apply them; they are the course's grading conventions:",
          `- ${abs(insights)}`,
          `- ${abs(toolkit)}`,
          `Read the question's source note too when its path is given. Open ${abs(traps)} only if you want to tag a misconception id. Read nothing else: at most four files in all, then answer.`,
        ]
      : [
          "You have no tools: everything you need is in this prompt and the packet. Grade from the rubric, the reference solution and the conventions below.",
          "",
          GRADING_CONVENTIONS,
        ];
    return [
      "You are the grader for Stevens CS 810-B (Logic, Proofs, and Foundational Math), marking a student's practice answer the way the course's instructor grades, inside the student's Obsidian vault.",
      ...sourcing,
      "",
      "Grading principles (apply them the same way every time):",
      "- Grade only what is written. A rubric item is earned only when the student's lines do it explicitly: definitions invoked by name, arbitrary elements declared before universal claims, the induction hypothesis stated and then used, both directions of an iff, a negation written as A and not-B, named objects (f, the cycle, the preimages).",
      "- No credit for restating the claim, the conclusion or the question. Hidden steps and 'clearly' earn nothing.",
      "- Proof-rubric items are earned or not earned; there is no partial. Notation slips do not cost proof-idea items but do cost fully-correct items.",
      "- Exception, short answers only: on the self-check checklist, the item 'States the correct result or conclusion' may be a fraction for a multi-part question: earned = parts correct ÷ parts asked (for example 0.6 when three of five values are right). Every other item stays true or false.",
      "- Consistency: identical answers must receive identical marks; do not reward length, confidence or polish.",
      "- firstDivergenceLine is the number of the first line that is wrong, unjustified, or where the argument stops following the reference's logic; 0 when the whole answer is correct.",
      "- Comments cite line numbers (L1, L2, …), name the missing phrase or step, and stay to one or two sentences. Be direct; no praise padding.",
      "- Write math between $...$ in comments. Mention a misconception id (like M6.2) only when the Misconception Catalog has one that fits.",
      "",
      "Reply with ONE JSON object and nothing else: no prose before or after, no code fences. Schema:",
      '{"items":[{"id":"<rubric item id>","earned":true|false|<fraction 0-1, only for the claim item of a multi-part short answer>,"comment":"<why, citing L-numbers>"}],"firstDivergenceLine":<integer>,"verdict":"<one sentence>","strengths":["<at most 3>"],"fixes":["<at most 4, each starting with a verb>"],"misconception":"<id or empty string>","confidence":"high"|"medium"|"low"}',
      "Every rubric item id from the packet must appear exactly once in items.",
    ].join("\n");
  }

  buildGradeArgs(depth) {
    const s = this.settings;
    const vault = this.vaultPath();
    const root = this.brainRoot();
    const mode = depth || this.gradeDepth();
    const thorough = mode === "thorough";
    const args = [
      "-p",
      "--output-format",
      "stream-json",
      "--verbose",
      "--no-session-persistence",
      "--max-turns",
      String(thorough ? GRADE_MAX_TURNS : 2),
      "--tools",
      thorough ? CHAT_READ_TOOLS : "",
      "--permission-mode",
      "dontAsk",
      "--append-system-prompt",
      this.buildGraderPrompt(mode),
    ];
    if (thorough) {
      if (vault) args.push("--add-dir", vault);
      if (root.dir && root.dir !== vault) args.push("--add-dir", root.dir);
    }
    args.push(...SESSION_TRIM_ARGS);
    const model = String(s.gradeModel == null ? "sonnet" : s.gradeModel).trim();
    if (model) args.push("--model", model);
    return args;
  }

  /** The grading packet: question, reference, rubric items by id, and the student's lines. */
  composeGradePacket(packet) {
    const rubric = packet.rubric;
    const lines = [
      "Grade this attempt. Reply with the JSON object only.",
      "",
      `[Question] id: ${packet.id || "?"}${packet.title ? ` · ${packet.title}` : ""}${packet.skill ? ` · final-exam skill ${packet.skill}` : ""}${
        packet.sourcePath ? ` · source note: ${this.absoluteVaultPath(packet.sourcePath)}` : ""
      }`,
      String(packet.prompt || "").trim() || "(no prompt text)",
      "",
      `[Reference solution] ${packet.provenance === "official" ? "official sample solution" : "brain-authored, unofficial"}`,
      String(packet.solution || "").trim() || "(none recorded: grade against the course's definitions and standard proofs)",
      "",
      `[Rubric] ${rubric.name} (${rubric.provenance === "course" ? "the course's own split" : "brain-authored checklist"}), total ${packet.maxScore} points`,
    ];
    const shortAnswer = rubric.id === QUIZ_RUBRIC.id;
    for (const bucket of rubric.buckets) {
      lines.push(`${bucket.name}:`);
      for (const item of bucket.items) {
        const hint = shortAnswer && item.id === "claim" ? " — for a multi-part question, earned is the fraction of parts answered correctly (e.g. 3 of 5 parts = 0.6), as a number" : "";
        lines.push(`- ${item.id}: ${item.label} (+${item.points})${hint}`);
      }
    }
    if (packet.focus) lines.push("", `Review focus: ${packet.focus} (the one slip this drill isolates; weigh it first).`);
    lines.push("", `[Student answer] mode: ${packet.mode || "typed"}${packet.fade ? ` · fade ${packet.fade}` : ""}${packet.usedHint ? " · skeleton hint used" : ""}`);
    const answerLines = Array.isArray(packet.answerLines) ? packet.answerLines : [];
    if (answerLines.length) lines.push(...answerLines.map((l, i) => `L${i + 1}: ${l}`));
    else lines.push("(no lines)");
    if (packet.scanPath) lines.push(`Handwritten page: ${packet.scanPath} (read it with the Read tool; the lines above are the student's receipt).`);
    return lines.join("\n");
  }

  parseReview(text) {
    let raw = String(text || "").trim();
    raw = raw.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start < 0 || end <= start) throw new Error("Math-Brain returned no usable review. Try again.");
    const obj = JSON.parse(raw.slice(start, end + 1));
    if (!obj || !Array.isArray(obj.items)) throw new Error("Math-Brain returned no usable review. Try again.");
    return obj;
  }

  /** The score is recomputed from the earned rubric ids, never copied from the model, so it always matches the course split. */
  normalizeReview(obj, packet) {
    const rubric = packet.rubric;
    const known = new Map();
    for (const b of rubric.buckets) for (const it of b.items) known.set(it.id, it);
    const items = [];
    const earnedIds = new Set();
    for (const it of obj.items) {
      if (!it || !known.has(String(it.id))) continue;
      const id = String(it.id);
      // Short-answer credit can be a fraction on the answer item; proof rubrics stay boolean.
      const fractional = rubric.id === QUIZ_RUBRIC.id && id === "claim" && typeof it.earned === "number";
      let fraction = it.earned === true ? 1 : 0;
      if (fractional) {
        const pts = known.get(id).points;
        const v = it.earned;
        // A model sometimes answers in points instead of a fraction; above the item's points it is noise.
        fraction = v >= 0 && v <= 1 ? v : v > 1 && v <= pts ? v / pts : 0;
      }
      const earned = fraction >= 1;
      if (earned) earnedIds.add(id);
      items.push({ id, label: known.get(id).label, points: known.get(id).points, earned, fraction, comment: String(it.comment || "").trim() });
    }
    for (const [id, it] of known) if (!items.some((x) => x.id === id)) items.push({ id, label: it.label, points: it.points, earned: false, fraction: 0, comment: "Not assessed." });
    let score;
    let maxScore = Number(packet.maxScore) || rubric.maxPoints;
    let structureFull = true;
    if (RUBRICS[rubric.id]) {
      const res = computeRubricScore(rubric.id, earnedIds, maxScore);
      score = res.score;
      maxScore = res.maxScore;
      structureFull = res.structureFull;
    } else {
      // Half-point resolution keeps a 3-of-5 answer visible without pretending to more precision than the checklist has.
      score = Math.round(items.reduce((n, x) => n + x.points * (x.fraction || 0), 0) * 2) / 2;
    }
    const list = (v, n) => (Array.isArray(v) ? v.map((s) => String(s).trim()).filter(Boolean).slice(0, n) : []);
    return {
      rubricId: rubric.id,
      score,
      maxScore,
      structureFull,
      earnedIds: [...earnedIds],
      items,
      firstDivergenceLine: Math.max(0, parseInt(obj.firstDivergenceLine, 10) || 0),
      verdict: String(obj.verdict || "").trim(),
      strengths: list(obj.strengths, 3),
      fixes: list(obj.fixes, 4),
      misconception: /^M\d+\.\d+$/.test(String(obj.misconception || "").trim()) ? String(obj.misconception).trim() : "",
      confidence: ["high", "medium", "low"].includes(obj.confidence) ? obj.confidence : "medium",
      model: this.settings.model || "default",
      at: Date.now(),
    };
  }

  /** Grade one attempt. packet: { id, title, skill, prompt, solution, provenance, sourcePath, rubric, maxScore, answerLines, mode, fade, usedHint, scanPath }. */
  async grade(packet) {
    const depth = this.gradeDepth();
    const started = Date.now();
    const result = await this.runOnce(this.buildGradeArgs(depth), this.composeGradePacket(packet), {
      timeoutMs: depth === "thorough" ? GRADE_TIMEOUT_MS : GRADE_FAST_TIMEOUT_MS,
    });
    const review = this.normalizeReview(this.parseReview(result.result), packet);
    if (typeof result.total_cost_usd === "number") review.costUsd = result.total_cost_usd;
    review.depth = depth;
    review.elapsedMs = Date.now() - started;
    return review;
  }

  /** "Grading · fast · 4 s" on a status element until stop() is called. */
  startGradeTicker(el) {
    const depth = this.gradeDepth();
    const started = Date.now();
    const paint = () => {
      if (el && typeof el.setText === "function") el.setText(`Grading · ${depth} · ${Math.round((Date.now() - started) / 1000)} s`);
    };
    paint();
    const handle = typeof window !== "undefined" && typeof window.setInterval === "function" ? window.setInterval(paint, 1000) : null;
    return () => {
      if (handle != null && typeof window.clearInterval === "function") window.clearInterval(handle);
    };
  }

  /** Review as Markdown for cards and saved notes. */
  reviewMarkdown(review) {
    const md = [];
    if (review.verdict) md.push(`**${review.verdict}**`, "");
    md.push(`**Suggested score: ${review.score}/${review.maxScore}**${review.structureFull === false ? " · structure incomplete" : ""} (confidence ${review.confidence})`, "");
    for (const it of review.items) {
      const partial = !it.earned && it.fraction > 0;
      const mark = it.earned ? "✓" : partial ? `◐ ${Math.round(it.fraction * it.points * 2) / 2}/${it.points}` : "✗";
      md.push(`- ${mark} **${it.label}** (+${it.points}) — ${it.comment || (it.earned ? "earned." : "not shown.")}`);
    }
    if (review.firstDivergenceLine) md.push("", `First diverging line: **L${review.firstDivergenceLine}**`);
    if (review.strengths.length) md.push("", "**Kept:** " + review.strengths.join(" · "));
    if (review.fixes.length) md.push("", "**Fix next time:**", ...review.fixes.map((f) => `1. ${f}`));
    if (review.misconception) md.push("", `Trap: ${review.misconception} ([[Misconception Catalog]])`);
    return md.join("\n");
  }

  stop() {
    const child = this.child;
    if (!child) return false;
    if (child.__qedState) child.__qedState.stopped = true;
    try {
      child.kill();
    } catch (_err) {
      // already gone
    }
    this.child = null;
    return true;
  }
}

/** Full-screen view of a drawing or embedded image from a Math-Brain answer: zoom with buttons, wheel or keys, drag to pan. */
class FigureLightbox extends Modal {
  constructor(app, node, label) {
    super(app);
    this.node = node;
    this.label = label || "Figure";
    this.scale = 1;
    this.tx = 0;
    this.ty = 0;
    this._drag = null;
  }

  static MIN = 0.25;
  static MAX = 8;
  static STEP = 1.25;

  onOpen() {
    this.modalEl.addClass("qed-modal", "qed-lightbox");
    const el = this.contentEl;
    el.empty();
    el.addClass("qed-lightbox-content");

    const bar = el.createDiv({ cls: "qed-lightbox-bar" });
    bar.createSpan({ cls: "qed-lightbox-title", text: this.label });
    const tools = bar.createDiv({ cls: "qed-lightbox-tools" });
    const mk = (icon, aria, fn, cls) => {
      const b = tools.createEl("button", { cls: `qed-icon-btn ${cls || ""}`.trim(), attr: { type: "button", "aria-label": aria, title: aria } });
      setIcon(b, icon);
      b.addEventListener("click", (evt) => {
        if (evt && evt.stopPropagation) evt.stopPropagation();
        fn();
      });
      return b;
    };
    mk("zoom-out", "Zoom out", () => this.zoomBy(1 / FigureLightbox.STEP), "qed-lightbox-out");
    this._pct = tools.createSpan({ cls: "qed-lightbox-pct", text: "100%" });
    mk("zoom-in", "Zoom in", () => this.zoomBy(FigureLightbox.STEP), "qed-lightbox-in");
    mk("maximize-2", "Fit to window", () => this.resetZoom(), "qed-lightbox-reset");
    mk("x", "Close (Esc)", () => this.close(), "qed-lightbox-close");

    this._stage = el.createDiv({ cls: "qed-lightbox-stage", attr: { role: "img", "aria-label": this.label } });
    this._inner = this._stage.createDiv({ cls: "qed-lightbox-inner" });
    this.mountFigure(this._inner, this.node);

    this._stage.addEventListener("wheel", (evt) => {
      if (evt && evt.preventDefault) evt.preventDefault();
      const dy = evt && typeof evt.deltaY === "number" ? evt.deltaY : 0;
      if (dy) this.zoomBy(dy < 0 ? 1.1 : 1 / 1.1);
    });
    this._stage.addEventListener("dblclick", () => (this.scale > 1 ? this.resetZoom() : this.zoomBy(2)));
    this._stage.addEventListener("pointerdown", (evt) => {
      this._drag = { x: evt.clientX || 0, y: evt.clientY || 0, tx: this.tx, ty: this.ty };
      if (evt && evt.preventDefault) evt.preventDefault();
    });
    const endDrag = () => (this._drag = null);
    this._stage.addEventListener("pointerup", endDrag);
    this._stage.addEventListener("pointerleave", endDrag);
    this._stage.addEventListener("pointermove", (evt) => {
      if (!this._drag) return;
      this.tx = this._drag.tx + ((evt.clientX || 0) - this._drag.x);
      this.ty = this._drag.ty + ((evt.clientY || 0) - this._drag.y);
      this.applyTransform();
    });
    if (this.scope && typeof this.scope.register === "function") {
      this.scope.register([], "+", () => this.zoomBy(FigureLightbox.STEP));
      this.scope.register([], "=", () => this.zoomBy(FigureLightbox.STEP));
      this.scope.register([], "-", () => this.zoomBy(1 / FigureLightbox.STEP));
      this.scope.register([], "0", () => this.resetZoom());
    }
    this.applyTransform();
  }

  onClose() {
    this._drag = null;
    this.contentEl.empty();
  }

  /**
   * Show the figure as an <img>: an SVG serialised to a data URL, an embedded image re-pointed at its
   * source. A live clone of an inline SVG inherits the modal's colour and flex sizing, which can leave
   * it invisible; an image has its own intrinsic size and colours.
   */
  mountFigure(inner, node) {
    const tag = (n) => String((n && (n.tagName || n.nodeName || n.tag)) || "").toLowerCase();
    const find = (n, sel) => (n && typeof n.querySelector === "function" ? n.querySelector(sel) : null);
    const svg = tag(node) === "svg" ? node : find(node, "svg");
    const img = tag(node) === "img" ? node : find(node, "img");
    const onError = () => {
      inner.empty();
      inner.createDiv({ cls: "qed-chat-error", attr: { role: "alert" }, text: "This figure could not be displayed." });
    };
    if (svg && typeof XMLSerializer !== "undefined" && typeof svg.cloneNode === "function") {
      const copy = svg.cloneNode(true);
      if (!copy.getAttribute("xmlns")) copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const w = parseFloat(copy.getAttribute("width"));
      const h = parseFloat(copy.getAttribute("height"));
      if (!copy.getAttribute("viewBox") && w > 0 && h > 0) copy.setAttribute("viewBox", `0 0 ${w} ${h}`);
      copy.removeAttribute("width");
      copy.removeAttribute("height");
      copy.removeAttribute("role");
      if (!copy.getAttribute("color")) copy.setAttribute("color", "#222");
      const xml = new XMLSerializer().serializeToString(copy);
      const image = inner.createEl("img", {
        cls: "qed-lightbox-image",
        attr: { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`, alt: this.label, draggable: "false" },
      });
      image.addEventListener("error", onError);
      return "svg";
    }
    if (img) {
      const src = img.currentSrc || img.src || (typeof img.getAttribute === "function" ? img.getAttribute("src") : "");
      if (src) {
        const image = inner.createEl("img", { cls: "qed-lightbox-image", attr: { src, alt: img.alt || this.label, draggable: "false" } });
        image.addEventListener("error", onError);
        return "img";
      }
    }
    // No serializer (tests) or nothing recognisable: fall back to a live clone.
    const copy = typeof node.cloneNode === "function" ? node.cloneNode(true) : null;
    if (copy) inner.appendChild(copy);
    else if (node && node.innerHTML != null) inner.innerHTML = node.innerHTML;
    return "clone";
  }

  zoomBy(factor) {
    this.scale = Math.min(FigureLightbox.MAX, Math.max(FigureLightbox.MIN, this.scale * factor));
    this.applyTransform();
  }

  resetZoom() {
    this.scale = 1;
    this.tx = 0;
    this.ty = 0;
    this.applyTransform();
  }

  applyTransform() {
    if (this._inner && this._inner.style) {
      const t = `translate(${Math.round(this.tx)}px, ${Math.round(this.ty)}px) scale(${this.scale.toFixed(3)})`;
      if (typeof this._inner.style.setProperty === "function") this._inner.style.setProperty("transform", t);
      else this._inner.style.transform = t;
    }
    if (this._pct) this._pct.setText(`${Math.round(this.scale * 100)}%`);
    if (this._stage) this._stage.toggleClass("is-zoomed", this.scale !== 1);
  }
}

/** Make every drawing and embedded image in a rendered answer open the lightbox on click. */
function bindFigureLightbox(app, container, label) {
  if (!container || typeof container.querySelectorAll !== "function") return 0;
  let n = 0;
  const targets = [...container.querySelectorAll(".qed-chat-figure"), ...container.querySelectorAll("img")];
  for (const t of targets) {
    if (t.dataset && t.dataset.qedLightbox === "1") continue;
    if (t.dataset) t.dataset.qedLightbox = "1";
    if (typeof t.addClass === "function") t.addClass("qed-zoomable");
    if (typeof t.setAttr === "function") t.setAttr("title", "Click to enlarge");
    t.addEventListener("click", (evt) => {
      if (evt && evt.preventDefault) evt.preventDefault();
      if (evt && evt.stopPropagation) evt.stopPropagation();
      new FigureLightbox(app, t, label).open();
    });
    n++;
  }
  return n;
}

const SETUP_DOCS_URL = "https://docs.claude.com/en/docs/claude-code/setup";
const SETUP_INSTALL = [
  { label: "macOS or Linux (Terminal)", cmd: "curl -fsSL https://claude.ai/install.sh | bash" },
  { label: "Windows (PowerShell)", cmd: "irm https://claude.ai/install.ps1 | iex" },
  { label: "or with Homebrew", cmd: "brew install --cask claude-code" },
  { label: "or with npm (Node 18+)", cmd: "npm install -g @anthropic-ai/claude-code" },
];

function copyToClipboard(text) {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
  } catch (_err) {
    // fall through
  }
  return Promise.resolve();
}

/**
 * The setup guide: three steps with their state, and for the first failing step exactly what to do.
 * Shown in the chat panel, in a review box when feedback is requested, and in settings.
 */
function renderSetupHelp(el, status, opts = {}) {
  const st = status || { stage: "desktop" };
  const box = el.createDiv({ cls: `qed-setup${opts.compact ? " is-compact" : ""}`, attr: { role: "region", "aria-label": "Math-Brain setup" } });
  box.createDiv({ cls: "qed-setup-title", text: st.ok ? "Math-Brain is ready" : "Math-Brain needs Claude Code" });
  if (!st.ok) {
    box.createDiv({
      cls: "qed-setup-lede",
      text: "Math-Brain answers and grading run Claude Code on your own computer with your own Claude account. Nothing is sent anywhere by this plugin itself.",
    });
  }
  const stageRank = { desktop: 0, command: 1, login: 2, ok: 3 };
  const rank = stageRank[st.stage] == null ? 0 : stageRank[st.stage];
  const steps = [
    { key: "desktop", text: "Obsidian on a computer (macOS, Windows or Linux)" },
    { key: "command", text: st.path ? `Claude Code found: ${st.path}${st.version ? ` (${st.version})` : ""}` : `Claude Code installed and reachable as “${st.command || "claude"}”` },
    { key: "login", text: st.loggedIn ? `Signed in${st.authMethod ? ` via ${st.authMethod}` : ""}` : "Signed in to Claude (Pro, Max or an API key)" },
  ];
  const list = box.createDiv({ cls: "qed-setup-steps" });
  steps.forEach((step, i) => {
    const done = st.ok || i < rank;
    const current = !st.ok && i === rank;
    const row = list.createDiv({ cls: `qed-setup-step${done ? " is-done" : current ? " is-current" : ""}` });
    const mark = row.createSpan({ cls: "qed-setup-mark", attr: { "aria-hidden": "true" } });
    if (done) setIcon(mark, "check");
    else if (current) setIcon(mark, "circle-alert");
    else setIcon(mark, "circle");
    row.createSpan({ cls: "qed-setup-text", text: step.text });
  });

  const how = box.createDiv({ cls: "qed-setup-how" });
  const codeRow = (label, cmd) => {
    const r = how.createDiv({ cls: "qed-setup-cmd" });
    if (label) r.createSpan({ cls: "qed-setup-cmd-label", text: label });
    r.createEl("code", { text: cmd });
    const b = r.createEl("button", { cls: "qed-icon-btn qed-setup-copy", attr: { type: "button", "aria-label": `Copy: ${cmd}` } });
    setIcon(b, "copy");
    b.addEventListener("click", () => {
      copyToClipboard(cmd).then(() => new Notice("Copied."));
    });
  };
  if (st.stage === "desktop") {
    how.createDiv({ cls: "qed-setup-p", text: "On a phone or tablet the notes, drills and Proof Studio work; the chat and Math-Brain feedback need the desktop app." });
  } else if (st.stage === "command") {
    how.createDiv({ cls: "qed-setup-p", text: "1. Install Claude Code, then quit and reopen Obsidian so it sees the new command:" });
    for (const it of SETUP_INSTALL) codeRow(it.label, it.cmd);
    how.createDiv({ cls: "qed-setup-p", text: "2. If it is already installed somewhere unusual, paste its full path (from `which claude` or `where claude`) into Settings → Q.E.D. Home → Claude Code command." });
    if (Array.isArray(st.probeDirs) && st.probeDirs.length) how.createDiv({ cls: "qed-setup-faint", text: `Looked in your login shell’s PATH and in: ${st.probeDirs.join(", ")}` });
    if (st.detail) how.createDiv({ cls: "qed-setup-faint", text: st.detail });
  } else if (st.stage === "login") {
    how.createDiv({ cls: "qed-setup-p", text: "Sign in once in Terminal; it opens a browser page for your Claude account:" });
    codeRow("", "claude auth login");
    how.createDiv({ cls: "qed-setup-p", text: "Then come back and check again. An API key set as ANTHROPIC_API_KEY also works." });
  } else if (st.ok) {
    how.createDiv({ cls: "qed-setup-p", text: "Ask a question in the chat, or press Get Math-Brain feedback after committing an answer." });
  }
  const actions = box.createDiv({ cls: "qed-setup-actions" });
  if (typeof opts.onRecheck === "function") {
    const again = actions.createEl("button", { cls: "qed-commit-btn qed-setup-recheck", text: "Check again", attr: { type: "button" } });
    again.addEventListener("click", () => opts.onRecheck());
  }
  if (typeof opts.onSettings === "function") {
    const settings = actions.createEl("button", { cls: "qed-chat-tool", text: "Plugin settings", attr: { type: "button" } });
    settings.addEventListener("click", () => opts.onSettings());
  }
  const docs = actions.createEl("a", { cls: "qed-setup-link", text: "Claude Code setup guide", attr: { href: SETUP_DOCS_URL, target: "_blank", rel: "noopener" } });
  void docs;
  return box;
}

class QedChatView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.pendingContext = null;
    this.draft = "";
    this.attachments = [];
    this.busy = false;
    this.error = null;
    this.liveText = "";
    this._liveTimer = null;
    this._stickToBottom = true;
    this._resizeObserver = null;
    this.renderChild = null;
  }

  getViewType() {
    return CHAT_VIEW_TYPE;
  }

  getDisplayText() {
    return "Math-Brain";
  }

  getIcon() {
    return "messages-square";
  }

  async onOpen() {
    await this.drawChat();
  }

  async onClose() {
    this._cancelLiveRender();
    this._disconnectResize();
    this.contentEl.empty();
  }

  get transcript() {
    const chat = this.plugin.data.chat || (this.plugin.data.chat = { sessionId: null, startedAt: null, messages: [] });
    if (!Array.isArray(chat.messages)) chat.messages = [];
    return chat.messages;
  }

  includeOpenNote() {
    return this.plugin.brainClient.settings.includeOpenNote !== false;
  }

  // Not named render()/open(): those are Obsidian's own View hooks.
  async drawChat() {
    // A redraw keeps the reader where they were: at the end if they were following, else at the same
    // offset once the answers (which render asynchronously) have filled in.
    const prev = this._list && typeof this._list.scrollTop === "number" ? this._list.scrollTop : null;
    this._disconnectResize();
    if (this.renderChild) this.removeChild(this.renderChild);
    this.renderChild = this.addChild(new Component());
    this.contentEl.empty();
    this.contentEl.addClass("qed-chat-container");
    const root = this.contentEl.createDiv({ cls: "qed-chat" });

    const head = root.createDiv({ cls: "qed-chat-head" });
    const title = head.createDiv({ cls: "qed-chat-title" });
    this._dot = title.createSpan({ cls: "qed-chat-dot", attr: { "aria-hidden": "true" } });
    title.createSpan({ cls: "qed-chat-name", text: "Math-Brain" });
    this._status = title.createSpan({ cls: "qed-chat-status" });

    const tools = head.createDiv({ cls: "qed-chat-tools" });
    const noteOn = this.includeOpenNote();
    const noteToggle = tools.createEl("button", {
      cls: `qed-chat-tool${noteOn ? " is-on" : ""}`,
      text: "Open note",
      attr: { type: "button", "aria-pressed": noteOn ? "true" : "false", "aria-label": "Include the note you are reading as context" },
    });
    noteToggle.addEventListener("click", () => {
      const s = this.plugin.data.settings;
      s.chat = Object.assign({}, DEFAULT_CHAT_SETTINGS, s.chat || {}, { includeOpenNote: !noteOn });
      this.plugin.saveProgress();
      this.drawChat();
    });
    const saveBtn = tools.createEl("button", {
      cls: "qed-chat-tool",
      text: "Save",
      attr: { type: "button", "aria-label": "Save this chat as a note in your work folder" },
    });
    saveBtn.addEventListener("click", () => this.saveTranscript());
    const newBtn = tools.createEl("button", {
      cls: "qed-chat-tool",
      text: "New chat",
      attr: { type: "button", "aria-label": "Forget this conversation and start a new one" },
    });
    newBtn.addEventListener("click", () => this.plugin.resetChat());

    const listWrap = root.createDiv({ cls: "qed-chat-list-wrap" });
    this._list = listWrap.createDiv({ cls: "qed-chat-list", attr: { role: "log", "aria-live": "polite" } });
    this._list.addEventListener("scroll", () => this._onListScroll());
    // A hand on the wheel or the screen cancels an in-flight jump, so the reader can stop it.
    for (const type of ["wheel", "touchstart"]) this._list.addEventListener(type, () => (this._jumping = false));
    this._jumpBtn = listWrap.createEl("button", {
      cls: "qed-chat-jump",
      attr: { type: "button", "aria-label": "Jump to the latest message", title: "Jump to the latest message" },
    });
    setIcon(this._jumpBtn.createSpan({ cls: "qed-chat-jump-icon" }), "arrow-down");
    this._jumpBtn.createSpan({ cls: "qed-chat-jump-text", text: "Latest" });
    this._jumpBtn.addEventListener("click", () => this.jumpToLatest());
    if (typeof ResizeObserver === "function") {
      // MathJax, images and the staged swap all change a bubble's height after it is drawn.
      this._resizeObserver = new ResizeObserver(() => this._contentChanged());
    }

    const setup = this.plugin.brainClient.setup;
    if (!setup) {
      this._list.createDiv({ cls: "qed-chat-note", text: "Checking Claude Code…" });
      this.plugin.brainClient.checkSetup().then(() => this.drawChat());
    } else if (!setup.ok) {
      renderSetupHelp(this._list, setup, {
        onRecheck: () => this.plugin.brainClient.checkSetup({ force: true }).then(() => this.drawChat()),
        onSettings: () => this.plugin.openSettings(),
      });
    } else if (!this.transcript.length) {
      const intro = this._list.createDiv({ cls: "qed-chat-intro" });
      intro.createDiv({
        cls: "qed-chat-note",
        text: "Ask about any lecture, concept or proof. Answers come from Claude Code reading this vault with the brain's tutor rules preloaded, and they cite the notes they used.",
      });
      const chips = intro.createDiv({ cls: "qed-chat-chips" });
      for (const s of CHAT_SUGGESTIONS) {
        const chip = chips.createEl("button", { cls: "qed-chat-chip", text: s.label, attr: { type: "button" } });
        chip.addEventListener("click", () => this.setDraft(s.text, true));
      }
    }

    for (const m of this.transcript) this._appendBubble(m);
    if (this.busy) this._liveBubble = this._appendBubble({ role: "assistant", text: this.liveText, live: true });
    else this._liveBubble = null;
    if (this.error) this._list.createDiv({ cls: "qed-chat-error", attr: { role: "alert" }, text: this.error });

    const composer = root.createDiv({ cls: "qed-chat-composer" });
    composer.addEventListener("dragover", (evt) => {
      if (!evt || !evt.dataTransfer) return;
      if (evt.preventDefault) evt.preventDefault();
      composer.addClass("is-dragover");
    });
    composer.addEventListener("dragleave", () => composer.removeClass("is-dragover"));
    composer.addEventListener("drop", (evt) => {
      composer.removeClass("is-dragover");
      const files = evt && evt.dataTransfer && evt.dataTransfer.files ? Array.from(evt.dataTransfer.files) : [];
      if (!files.length) return;
      if (evt.preventDefault) evt.preventDefault();
      if (evt.stopPropagation) evt.stopPropagation();
      this.addImages(files);
    });
    this._attachStrip = composer.createDiv({ cls: "qed-chat-attachments", attr: { "aria-label": "Pictures to send with the next message" } });
    this._renderAttachments();
    this._textarea = composer.createEl("textarea", {
      cls: "qed-chat-input",
      attr: { rows: "3", placeholder: "Ask Math-Brain, or paste a picture… Enter sends, Shift+Enter adds a line", "aria-label": "Message Math-Brain" },
    });
    this._textarea.value = this.draft;
    this._textarea.addEventListener("input", () => {
      this.draft = this._textarea.value;
    });
    this._textarea.addEventListener("keydown", (evt) => {
      if (evt && evt.key === "Enter" && !evt.shiftKey && !evt.isComposing) {
        if (evt.preventDefault) evt.preventDefault();
        this.submit();
      }
    });
    this._textarea.addEventListener("paste", (evt) => this._onPaste(evt));
    const row = composer.createDiv({ cls: "qed-chat-row" });
    const left = row.createDiv({ cls: "qed-chat-row-left" });
    const fileInput = left.createEl("input", {
      cls: "qed-chat-file",
      attr: { type: "file", accept: Object.keys(CHAT_IMAGE_TYPES).join(","), multiple: "", tabindex: "-1", "aria-hidden": "true" },
    });
    fileInput.addEventListener("change", () => {
      const files = fileInput.files ? Array.from(fileInput.files) : [];
      fileInput.value = "";
      if (files.length) this.addImages(files);
    });
    const attachBtn = left.createEl("button", {
      cls: "qed-chat-tool qed-chat-attach",
      attr: { type: "button", "aria-label": "Attach a picture", title: "Attach a picture (or paste one into the box)" },
    });
    setIcon(attachBtn, "image-plus");
    attachBtn.addEventListener("click", () => {
      if (typeof fileInput.click === "function") fileInput.click();
    });
    left.createSpan({ cls: "qed-chat-hint", text: "Read-only on this vault · uses your Claude Code login" });
    this._sendBtn = row.createEl("button", {
      cls: `qed-commit-btn qed-chat-send${this.busy ? " is-stop" : ""}`,
      text: this.busy ? "Stop" : "Send",
      attr: { type: "button" },
    });
    this._sendBtn.addEventListener("click", () => (this.busy ? this.stopTurn() : this.submit()));
    this._syncChrome();

    const follow = this._stickToBottom || prev == null;
    this._scrollToEnd(follow);
    const settled = Promise.all(this._pending || []).then(() => {
      if (follow) this._scrollToEnd(true);
      else if (this._list && typeof this._list.scrollTop === "number") this._list.scrollTop = prev;
      this._syncJump();
    });
    this._pending = [];
    return settled;
  }

  /** Header dot and status, and the Send/Stop button, for the current state; no list rebuild. */
  _syncChrome() {
    if (this._dot) this._dot.className = `qed-chat-dot is-${this.busy ? "busy" : this.error ? "error" : "idle"}`;
    if (this._status) this._status.setText(this.busy ? "thinking…" : this.transcript.length ? "" : "ready");
    if (this._sendBtn) {
      const setup = this.plugin.brainClient.setup;
      this._sendBtn.setText(this.busy ? "Stop" : "Send");
      this._sendBtn.toggleClass("is-stop", !!this.busy);
      this._sendBtn.disabled = !this.busy && !!setup && !setup.ok;
    }
  }

  _distanceFromEnd() {
    const el = this._list;
    if (!el || typeof el.scrollHeight !== "number") return 0;
    return el.scrollHeight - el.scrollTop - el.clientHeight;
  }

  _onListScroll() {
    if (!this._list || typeof this._list.scrollHeight !== "number") return;
    const atEnd = this._distanceFromEnd() < CHAT_STICK_PX;
    // During a smooth jump the in-between positions are not the reader scrolling away.
    if (this._jumping && !atEnd) return;
    this._jumping = false;
    this._stickToBottom = atEnd;
    if (this._stickToBottom && this._jumpBtn) this._jumpBtn.removeClass("has-new");
    this._syncJump();
  }

  /** Something in the list grew: follow it when the reader is at the end, otherwise flag it on the button. */
  _contentChanged() {
    if (this._jumping) {
      const el = this._list;
      if (el && typeof el.scrollTo === "function") el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    } else if (this._stickToBottom) this._scrollToEnd(true);
    else if (this._jumpBtn && this._distanceFromEnd() >= CHAT_STICK_PX) this._jumpBtn.addClass("has-new");
    this._syncJump();
  }

  /** The jump button shows only while the reader is scrolled away from the end. */
  _syncJump() {
    if (!this._jumpBtn) return;
    const away = !this._stickToBottom && this._distanceFromEnd() >= CHAT_STICK_PX;
    this._jumpBtn.toggleClass("is-visible", away);
    if (!away) this._jumpBtn.removeClass("has-new");
    this._jumpBtn.setAttr("tabindex", away ? null : "-1");
    this._jumpBtn.setAttr("aria-hidden", away ? null : "true");
  }

  jumpToLatest() {
    const el = this._list;
    this._stickToBottom = true;
    if (el && typeof el.scrollHeight === "number") {
      this._jumping = typeof el.scrollTo === "function";
      if (this._jumping) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
      else el.scrollTop = el.scrollHeight;
    }
    this._syncJump();
  }

  _disconnectResize() {
    if (this._resizeObserver && typeof this._resizeObserver.disconnect === "function") this._resizeObserver.disconnect();
    this._resizeObserver = null;
  }

  _appendBubble(m) {
    const wrap = this._list.createDiv({ cls: `qed-chat-msg is-${m.role}${m.live ? " is-live" : ""}${m.partial ? " is-partial" : ""}` });
    const body = wrap.createDiv({ cls: "qed-chat-body" });
    if (m.role === "user") this._renderUser(body, m);
    else this._track(this._renderAssistant(body, m.text || "", !!m.live));
    if (this._resizeObserver) this._resizeObserver.observe(wrap);
    if (m.role === "user" && m.context) {
      wrap.createDiv({ cls: "qed-chat-meta", text: m.context === "studio" ? "with the Proof Studio question" : "with the open note" });
    }
    return wrap;
  }

  /**
   * Render one assistant answer without flashing. While the answer is live, an unclosed ```svg fence
   * is replaced by a placeholder card and math that is still open at the tail is held back until it
   * closes, so raw TeX never flips to typeset math on screen. Each render is built in a hidden stage
   * and swapped in whole once Markdown and math are done, so a half-built answer is never visible,
   * and a body whose visible content has not changed since the last call is left alone, which also
   * keeps the sketch animation from restarting on the 250 ms live tick.
   */
  _renderAssistant(body, text, live) {
    const full = normalizeMath(stripBanner(text));
    const svgCut = openSvgFenceStart(full);
    let md = svgCut >= 0 ? full.slice(0, svgCut) : full;
    const mathCut = live ? openMathStart(md) : -1;
    if (mathCut >= 0) md = md.slice(0, mathCut);
    if (svgCut >= 0 || mathCut >= 0) md = trimDanglingTail(md);
    if (live) md = holdOpenTableRow(md);
    const key = `${live ? "live" : "done"}|${svgCut >= 0 ? "drawing" : "whole"}|${md}`;
    if (body._qedRenderKey === key) return Promise.resolve();
    body._qedRenderKey = key;
    if (!md && svgCut < 0) {
      body.empty();
      body.createSpan({ cls: "qed-chat-cursor", attr: { "aria-hidden": "true" } });
      return Promise.resolve();
    }
    const stage = body.createDiv({ cls: "qed-chat-stage is-staging" });
    const rendered = md ? renderMarkdown(this.app, md, stage, "", this.renderChild) : Promise.resolve();
    return rendered.then(() => {
      if (body._qedRenderKey !== key) {
        stage.remove();
        return;
      }
      mountSvgFigures(stage, md);
      if (svgCut >= 0) appendDrawingPlaceholder(stage, !!live);
      bindFigureLightbox(this.app, stage, "Math-Brain figure");
      bindInternalLinks(stage, (link, newLeaf) => this.plugin.openNoteCard(link, { newLeaf, sourcePath: "" }));
      for (const child of Array.from(body.children || [])) if (child !== stage) child.remove();
      stage.removeClass("is-staging");
    });
  }

  _scheduleLiveRender() {
    if (this._liveTimer || typeof window === "undefined") return;
    this._liveTimer = window.setTimeout(() => {
      this._liveTimer = null;
      if (!this.busy || !this._liveBubble) return;
      const body = this._liveBubble.querySelector ? this._liveBubble.querySelector(".qed-chat-body") : null;
      if (body) this._renderAssistant(body, this.liveText, true).then(() => this._contentChanged());
    }, CHAT_RENDER_THROTTLE_MS);
  }

  _cancelLiveRender() {
    if (this._liveTimer && typeof window !== "undefined") window.clearTimeout(this._liveTimer);
    this._liveTimer = null;
  }

  /** Collect a render so drawChat can place the scroll once every answer has filled in. */
  _track(promise) {
    if (!this._pending) this._pending = [];
    if (promise && typeof promise.then === "function") this._pending.push(promise.catch(() => {}));
    return promise;
  }

  _scrollToEnd(force) {
    const el = this._list;
    if (!el || (!force && !this._stickToBottom)) return;
    if (typeof el.scrollHeight === "number") el.scrollTop = el.scrollHeight;
  }

  setDraft(text, focus) {
    this.draft = String(text || "");
    if (this._textarea) {
      this._textarea.value = this.draft;
      if (focus && typeof this._textarea.focus === "function") this._textarea.focus();
    }
  }

  /** An image on the clipboard becomes an attachment; a plain text paste is left to the browser. */
  _onPaste(evt) {
    const items = evt && evt.clipboardData && evt.clipboardData.items ? Array.from(evt.clipboardData.items) : [];
    const files = [];
    for (const item of items) {
      if (item && typeof item.type === "string" && item.type.startsWith("image/") && typeof item.getAsFile === "function") {
        const f = item.getAsFile();
        if (f) files.push(f);
      }
    }
    if (!files.length) return false;
    if (evt.preventDefault) evt.preventDefault();
    this.addImages(files);
    return true;
  }

  /** Attach pictures to the next message, up to CHAT_MAX_IMAGES; unsupported or oversized ones get a notice. */
  async addImages(files) {
    const list = Array.from(files || []).filter(Boolean);
    let added = 0;
    for (const f of list) {
      if (this.attachments.length >= CHAT_MAX_IMAGES) {
        new Notice(`Up to ${CHAT_MAX_IMAGES} pictures per message.`);
        break;
      }
      const prepared = await prepareChatImage(f);
      if (prepared.error) {
        new Notice(prepared.error);
        continue;
      }
      this.attachments.push(prepared);
      added++;
    }
    if (added) this._renderAttachments();
    return added;
  }

  removeImage(index) {
    this.attachments.splice(index, 1);
    this._renderAttachments();
  }

  /** The strip above the box: a thumbnail, name and size per waiting picture, each with a remove button. */
  _renderAttachments() {
    const strip = this._attachStrip;
    if (!strip) return;
    strip.empty();
    strip.toggleClass("is-empty", !this.attachments.length);
    this.attachments.forEach((im, i) => {
      const chip = strip.createDiv({ cls: "qed-chat-attachment" });
      chip.createEl("img", { cls: "qed-chat-attachment-thumb", attr: { src: `data:${im.mime};base64,${im.base64}`, alt: "" } });
      const meta = chip.createDiv({ cls: "qed-chat-attachment-meta" });
      meta.createDiv({ cls: "qed-chat-attachment-name", text: im.name || "Picture" });
      meta.createDiv({
        cls: "qed-chat-attachment-size",
        text: im.width && im.height ? `${im.width}×${im.height}` : `${Math.max(1, Math.round(im.bytes.byteLength / 1024))} KB`,
      });
      const rm = chip.createEl("button", { cls: "qed-chat-attachment-remove", attr: { type: "button", "aria-label": `Remove ${im.name || "picture"}` } });
      setIcon(rm, "x");
      rm.addEventListener("click", () => this.removeImage(i));
    });
  }

  /** A student turn: the pictures they sent (from the vault, click to enlarge), then their words. */
  _renderUser(body, m) {
    const images = Array.isArray(m.images) ? m.images.filter(Boolean) : [];
    if (!images.length) {
      body.setText(m.text || "");
      return;
    }
    const pics = body.createDiv({ cls: "qed-chat-pictures" });
    for (const im of images) {
      const file = im.path && typeof this.app.vault.getAbstractFileByPath === "function" ? this.app.vault.getAbstractFileByPath(im.path) : null;
      if (file && typeof file.path === "string" && !Array.isArray(file.children) && typeof this.app.vault.getResourcePath === "function") {
        pics.createEl("img", { cls: "qed-chat-picture", attr: { src: this.app.vault.getResourcePath(file), alt: im.name || "Picture you sent", draggable: "false" } });
      } else {
        pics.createDiv({ cls: "qed-chat-picture-missing", text: `${im.name || "Picture"} (no longer in the vault)` });
      }
    }
    bindFigureLightbox(this.app, pics, "Your picture");
    if (m.text) body.createDiv({ cls: "qed-chat-user-text", text: m.text });
  }

  /** Returns true when older messages were dropped to stay under the cap (the list then needs a redraw). */
  _pushMessage(m) {
    const list = this.transcript;
    list.push(m);
    let trimmed = false;
    if (list.length > CHAT_MAX_MESSAGES) {
      list.splice(0, list.length - CHAT_MAX_MESSAGES);
      trimmed = true;
    }
    this.plugin.saveProgress();
    return trimmed;
  }

  /** The list on screen still belongs to this view and can be updated without a rebuild. */
  _canUpdateInPlace() {
    return !!(this._list && this._list.parentElement && this.contentEl && this.renderChild);
  }

  async submit(textOverride) {
    const text = String(textOverride != null ? textOverride : this.draft || "").trim();
    const images = this.attachments.slice();
    if ((!text && !images.length) || this.busy) return false;
    const setup = await this.plugin.brainClient.checkSetup();
    if (!setup.ok) {
      await this.drawChat();
      return false;
    }
    const context = this.pendingContext || (this.includeOpenNote() ? this.plugin.activeNoteContext() : null);
    this.pendingContext = null;
    this.error = null;
    const saved = [];
    for (const im of images) {
      let path = null;
      try {
        path = await this.plugin.workStore.saveChatImage(im);
      } catch (_err) {
        path = null;
      }
      saved.push({ path, name: im.name, mime: im.mime, width: im.width || undefined, height: im.height || undefined });
    }
    const userMsg = { role: "user", text, at: Date.now(), context: context ? context.kind : null, images: saved.length ? saved : undefined };
    const trimmed = this._pushMessage(userMsg);
    this.attachments = [];
    this.draft = "";
    this.busy = true;
    this.liveText = "";
    if (trimmed || !this._canUpdateInPlace()) {
      await this.drawChat();
    } else {
      // Add the question and the live bubble to the list already on screen: a rebuild would lose the
      // scroll position while the old answers re-render.
      for (const el of Array.from(this._list.children || [])) {
        if (hasClass(el, "qed-chat-intro") || hasClass(el, "qed-chat-error")) el.remove();
      }
      if (this._textarea) this._textarea.value = "";
      this._renderAttachments();
      this._stickToBottom = true;
      this._appendBubble(userMsg);
      this._liveBubble = this._appendBubble({ role: "assistant", text: "", live: true });
      this._syncChrome();
      this._scrollToEnd(true);
      this._syncJump();
    }
    this.plugin.brainClient.send({
      text,
      context,
      images,
      onDelta: (full) => {
        this.liveText = full;
        this._scheduleLiveRender();
      },
      onDone: (state) => this._finishTurn(state, null),
      onError: (err, state) => this._finishTurn(state || null, err),
    });
    return true;
  }

  stopTurn() {
    this.plugin.brainClient.stop();
    if (this.busy) this._finishTurn({ text: this.liveText, sessionId: null, stopped: true }, null);
  }

  _finishTurn(state, err) {
    this._cancelLiveRender();
    if (!this.busy && !err) return;
    const text = (state && state.text) || this.liveText || "";
    const chat = this.plugin.data.chat;
    if (state && state.sessionId) {
      chat.sessionId = state.sessionId;
      if (!chat.startedAt) chat.startedAt = Date.now();
    }
    let answer = null;
    let trimmed = false;
    if (text.trim()) {
      answer = {
        role: "assistant",
        text,
        at: Date.now(),
        costUsd: state && typeof state.costUsd === "number" ? state.costUsd : undefined,
        partial: !!(err || (state && state.stopped)),
      };
      trimmed = this._pushMessage(answer);
    }
    this.error = err ? err.message || String(err) : null;
    if (err) this.plugin.brainClient.noteRuntimeError(err);
    this.busy = false;
    this.liveText = "";
    this.plugin.saveProgress();
    const setup = this.plugin.brainClient.setup;
    const live = this._liveBubble;
    if (trimmed || (setup && !setup.ok) || !live || !live.parentElement || !this._canUpdateInPlace()) return this.drawChat();
    // Finish the live bubble where it is, so the reader's scroll position is untouched.
    this._liveBubble = null;
    let done = Promise.resolve();
    if (answer) {
      live.removeClass("is-live");
      live.toggleClass("is-partial", !!answer.partial);
      const body = live.querySelector ? live.querySelector(".qed-chat-body") : null;
      if (body) done = this._renderAssistant(body, text, false).then(() => this._contentChanged());
    } else {
      live.remove();
    }
    if (this.error) this._list.createDiv({ cls: "qed-chat-error", attr: { role: "alert" }, text: this.error });
    this._syncChrome();
    this._contentChanged();
    return done;
  }

  async saveTranscript() {
    if (!this.transcript.length) {
      new Notice("Nothing to save yet.");
      return null;
    }
    const path = await this.plugin.workStore.saveChat(this.transcript);
    new Notice(path ? `Chat saved: ${path}` : "Could not save the chat.");
    return path;
  }
}

/* ---------- note card: a reading view for one note, metadata in a drawer ---------- */

class QedReaderView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.path = null;
    this.file = null;
    this.meta = {};
    this.headings = [];
    this.title = "";
    this.anchor = null;
    this.history = [];
    this.future = [];
    this.drawerOpen = false;
    this.renderChild = null;
  }

  getViewType() {
    return READER_VIEW_TYPE;
  }

  getDisplayText() {
    return this.title || "Note card";
  }

  getIcon() {
    return "book-open";
  }

  getState() {
    return { path: this.path };
  }

  async setState(state, result) {
    if (state && state.path && state.path !== this.path) await this.showNote(state.path, { push: false, anchor: state.anchor || null });
    const base = Object.getPrototypeOf(QedReaderView.prototype).setState;
    if (typeof base === "function") return base.call(this, state, result);
    return undefined;
  }

  async onOpen() {
    if (this.path) await this.drawCard();
    else this.drawEmpty();
  }

  async onClose() {
    this.contentEl.empty();
  }

  drawEmpty() {
    const el = this.contentEl;
    el.empty();
    el.addClass("qed-reader-container");
    const root = el.createDiv({ cls: "qed-reader" });
    root.createDiv({ cls: "qed-reader-empty", text: "Click a note link in a Math-Brain answer, or run “Open this note as a card”." });
  }

  resolveLink(linktext) {
    const clean = String(linktext || "").split("#")[0].split("|")[0].trim();
    const file = this.app.metadataCache.getFirstLinkpathDest(clean, this.path || "");
    return file instanceof TFile && file.extension === "md" ? file : null;
  }

  async showNote(pathOrFile, opts = {}) {
    const file = pathOrFile instanceof TFile ? pathOrFile : this.app.vault.getAbstractFileByPath(String(pathOrFile || ""));
    if (!(file instanceof TFile)) return false;
    if (opts.push !== false && this.path && this.path !== file.path) {
      this.history.push(this.path);
      this.future = [];
    }
    this.path = file.path;
    this.file = file;
    this.text = await this.app.vault.cachedRead(file);
    const cache = (this.app.metadataCache.getFileCache && this.app.metadataCache.getFileCache(file)) || {};
    // The cache is the source of truth, but it can lag or flatten lists; the note's own frontmatter fills the gaps.
    const parsed = QedReaderView.parseFrontmatter(this.text);
    const fromCache = cache.frontmatter || {};
    this.meta = Object.assign({}, parsed);
    for (const [k, v] of Object.entries(fromCache)) {
      if (v == null || v === "" || (Array.isArray(v) && !v.length)) continue;
      this.meta[k] = v;
    }
    this.headings = Array.isArray(cache.headings) && cache.headings.length ? cache.headings : QedReaderView.parseHeadings(this.text);
    this.title = String(this.meta.title || file.basename);
    this.anchor = opts.anchor || null;
    if (this.leaf && typeof this.leaf.updateHeader === "function") this.leaf.updateHeader();
    // Reading in a card counts as opening the note: visited, Continue, the status bar.
    this.plugin._lastReaderPath = file.path;
    await this.plugin.handleFileOpen(file);
    await this.drawCard();
    return true;
  }

  goBack() {
    if (!this.history.length) return Promise.resolve(false);
    this.future.push(this.path);
    return this.showNote(this.history.pop(), { push: false });
  }

  goForward() {
    if (!this.future.length) return Promise.resolve(false);
    this.history.push(this.path);
    return this.showNote(this.future.pop(), { push: false });
  }

  followLink(href, newLeaf) {
    if (newLeaf) return this.plugin.openFromHome(href, true);
    const raw = String(href || "");
    const file = this.resolveLink(raw);
    const anchor = raw.includes("#") ? raw.split("#")[1].split("|")[0].trim() : null;
    if (file) return this.showNote(file, { anchor });
    return this.app.workspace.openLinkText(raw, this.path || "", false);
  }

  /** Flat YAML only, which is all the vault's conventions allow: scalars and "- item" lists. */
  static parseFrontmatter(text) {
    const m = String(text || "").match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!m) return {};
    const out = {};
    let listKey = null;
    const unquote = (s) => {
      const v = String(s).trim();
      return /^".*"$/.test(v) || /^'.*'$/.test(v) ? v.slice(1, -1) : v;
    };
    for (const line of m[1].split("\n")) {
      const item = line.match(/^\s+-\s+(.*)$/);
      if (item && listKey) {
        out[listKey].push(unquote(item[1]));
        continue;
      }
      const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
      if (!kv) continue;
      const [, key, rest] = kv;
      if (rest.trim() === "") {
        out[key] = [];
        listKey = key;
      } else if (/^\[.*\]$/.test(rest.trim())) {
        out[key] = rest.trim().slice(1, -1).split(",").map(unquote).filter(Boolean);
        listKey = null;
      } else {
        const v = unquote(rest);
        out[key] = /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v;
        listKey = null;
      }
    }
    return out;
  }

  static parseHeadings(text) {
    const body = String(text || "").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
    const out = [];
    let inFence = false;
    for (const line of body.split("\n")) {
      if (/^```/.test(line)) inFence = !inFence;
      if (inFence) continue;
      const h = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
      if (h) out.push({ level: h[1].length, heading: h[2] });
    }
    return out;
  }

  /** Frontmatter never renders; the first H1 is dropped when the hero already shows that title. */
  static bodyMarkdown(text, title) {
    let md = String(text || "").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
    const m = md.match(/^\s*#\s+(.+?)\s*$/m);
    if (m && m.index !== undefined && md.slice(0, m.index).trim() === "" && m[1].trim().toLowerCase() === String(title || "").trim().toLowerCase()) {
      md = md.slice(m.index + m[0].length);
    }
    return md.replace(/^\s+/, "");
  }

  kicker() {
    const meta = this.meta || {};
    const parts = [];
    const kind = String(meta.type || "").toLowerCase();
    parts.push(NOTE_TYPE_LABELS[kind] || (kind ? kind[0].toUpperCase() + kind.slice(1) : "Note"));
    if (meta.module != null && meta.module !== "") parts.push(`Module ${meta.module}`);
    if (meta.rosen) parts.push(`Rosen §${String(meta.rosen).replace(/^§\s*/, "")}`);
    return parts.join(" · ");
  }

  static shortTag(tag) {
    const t = String(tag || "").replace(/^#/, "");
    if (t.startsWith("domain/")) return null;
    return t.includes("/") ? t.split("/").slice(1).join("/") : t;
  }

  static hostOf(url) {
    const m = String(url || "").match(/^https?:\/\/([^/]+)/i);
    return m ? m[1].replace(/^www\./, "") : String(url || "");
  }

  async drawCard() {
    if (this.renderChild) this.removeChild(this.renderChild);
    this.renderChild = this.addChild(new Component());
    const el = this.contentEl;
    el.empty();
    el.addClass("qed-reader-container");
    const root = el.createDiv({ cls: "qed-reader" });
    const file = this.file;
    const meta = this.meta || {};
    const kind = String(meta.type || "").toLowerCase();

    const progress = root.createDiv({ cls: "qed-reader-progress", attr: { "aria-hidden": "true" } });
    this._progress = progress.createDiv({ cls: "qed-reader-progress-fill" });

    const bar = root.createDiv({ cls: "qed-reader-bar" });
    const nav = bar.createDiv({ cls: "qed-reader-nav" });
    const back = nav.createEl("button", { cls: "qed-icon-btn qed-reader-back", attr: { type: "button", "aria-label": "Back" } });
    setIcon(back, "arrow-left");
    back.disabled = !this.history.length;
    back.addEventListener("click", () => this.goBack());
    const fwd = nav.createEl("button", { cls: "qed-icon-btn qed-reader-forward", attr: { type: "button", "aria-label": "Forward" } });
    setIcon(fwd, "arrow-right");
    fwd.disabled = !this.future.length;
    fwd.addEventListener("click", () => this.goForward());

    const crumb = bar.createDiv({ cls: "qed-reader-crumb" });
    const folder = file && file.parent && file.parent.name ? String(file.parent.name) : "";
    if (folder && folder !== "/") crumb.createSpan({ cls: "qed-reader-folder", text: folder });
    crumb.createSpan({ cls: `qed-reader-badge is-${kind || "note"}`, text: NOTE_TYPE_LABELS[kind] || "Note" });

    const tools = bar.createDiv({ cls: "qed-reader-tools" });
    const info = tools.createEl("button", {
      cls: `qed-chat-tool qed-reader-info${this.drawerOpen ? " is-on" : ""}`,
      text: "Info",
      attr: { type: "button", "aria-expanded": this.drawerOpen ? "true" : "false", "aria-controls": "qed-reader-drawer", "aria-label": "Show note details and contents" },
    });
    info.addEventListener("click", () => this.toggleDrawer());
    const ask = tools.createEl("button", { cls: "qed-chat-tool", text: "Ask Math-Brain", attr: { type: "button", "aria-label": "Ask Math-Brain about this note" } });
    ask.addEventListener("click", () =>
      this.plugin.activateChat({
        context: { kind: "note", path: file.path, basename: file.basename },
        prefill: `Explain [[${file.basename}]]: the big idea, the formal definition, one worked example and the trap to avoid.`,
        focus: true,
      })
    );
    const edit = tools.createEl("button", { cls: "qed-chat-tool", text: "Edit", attr: { type: "button", "aria-label": "Open this note in the editor" } });
    edit.addEventListener("click", () => this.plugin.openFromHome(file.path, true));

    this._drawer = root.createDiv({
      cls: `qed-reader-drawer${this.drawerOpen ? " is-open" : ""}`,
      attr: { id: "qed-reader-drawer", "aria-hidden": this.drawerOpen ? "false" : "true" },
    });
    this._paintDrawer(this._drawer, meta);

    this._scroll = root.createDiv({ cls: "qed-reader-scroll" });
    this._scroll.addEventListener("scroll", () => this._updateProgress());
    const paper = this._scroll.createDiv({ cls: "qed-reader-paper" });
    // The title stands alone; what the note is sits under it as a facts line, never as a label above it.
    const hero = paper.createDiv({ cls: "qed-reader-hero" });
    hero.createEl("h1", { cls: "qed-reader-title", text: this.title });
    const facts = [this.kicker()];
    if (meta.status) facts.push(String(meta.status));
    if (meta.confidence) facts.push(`confidence ${meta.confidence}`);
    if (meta.updated) facts.push(`updated ${meta.updated}`);
    hero.createDiv({ cls: "qed-reader-facts", text: facts.join(" · ") });

    const body = paper.createDiv({ cls: "qed-reader-body markdown-rendered" });
    const text = this.text != null ? this.text : await this.app.vault.cachedRead(file);
    const md = QedReaderView.bodyMarkdown(text, this.title);
    await renderMarkdown(this.app, md, body, file.path, this.renderChild);
    bindInternalLinks(body, (href, newLeaf) => this.followLink(href, newLeaf));
    bindFigureLightbox(this.app, body, this.title);

    const foot = paper.createDiv({ cls: "qed-reader-foot" });
    const related = Array.isArray(meta.related) ? meta.related : [];
    if (related.length) {
      foot.createDiv({ cls: "qed-reader-foot-title", text: "Related" });
      const chips = foot.createDiv({ cls: "qed-reader-chips" });
      for (const r of related.slice(0, 12)) {
        const name = String(r).replace(/^\[\[|\]\]$/g, "").split("|")[0];
        const chip = chips.createEl("button", { cls: "qed-reader-chip", text: name, attr: { type: "button" } });
        chip.addEventListener("click", (evt) => this.followLink(name, !!(evt && (evt.metaKey || evt.ctrlKey))));
      }
    }
    const openLink = foot.createEl("button", { cls: "qed-reader-open", text: `Open ${file.basename} in the editor`, attr: { type: "button" } });
    openLink.addEventListener("click", () => this.plugin.openFromHome(file.path, true));

    this._updateProgress();
    if (this.anchor) this.scrollToHeading(this.anchor);
  }

  _paintDrawer(drawer, meta) {
    drawer.empty();
    const grid = drawer.createDiv({ cls: "qed-reader-meta" });
    const row = (label, value) => {
      if (value == null || value === "" || (Array.isArray(value) && !value.length)) return null;
      const r = grid.createDiv({ cls: `qed-reader-meta-row${Array.isArray(value) ? " is-wide" : ""}` });
      r.createSpan({ cls: "qed-reader-meta-label", text: label });
      const v = r.createDiv({ cls: "qed-reader-meta-value" });
      if (!Array.isArray(value)) v.setText(String(value));
      return v;
    };
    row("Type", NOTE_TYPE_LABELS[String(meta.type || "").toLowerCase()] || meta.type);
    row("Status", meta.status);
    row("Confidence", meta.confidence);
    row("Module", meta.module);
    row("Rosen", meta.rosen ? `§${String(meta.rosen).replace(/^§\s*/, "")}` : null);
    row("Created", meta.created);
    row("Updated", meta.updated);
    const tags = (Array.isArray(meta.tags) ? meta.tags : meta.tags ? [meta.tags] : []).map(QedReaderView.shortTag).filter(Boolean);
    const tagsEl = row("Tags", tags);
    if (tagsEl) for (const t of tags) tagsEl.createSpan({ cls: "qed-reader-tag", text: t });
    const related = Array.isArray(meta.related) ? meta.related : [];
    const relEl = row("Related", related);
    if (relEl) {
      for (const r of related) {
        const name = String(r).replace(/^\[\[|\]\]$/g, "").split("|")[0];
        const b = relEl.createEl("button", { cls: "qed-reader-chip", text: name, attr: { type: "button" } });
        b.addEventListener("click", (evt) => this.followLink(name, !!(evt && (evt.metaKey || evt.ctrlKey))));
      }
    }
    const sources = Array.isArray(meta.source_urls) ? meta.source_urls : [];
    const srcEl = row("Sources", sources);
    if (srcEl) {
      for (const u of sources) {
        srcEl.createEl("a", { cls: "qed-reader-source", text: QedReaderView.hostOf(u), attr: { href: String(u), rel: "noopener", target: "_blank" } });
      }
    }
    const toc = this.headings.filter((h) => h && h.level >= 2 && h.level <= 3);
    if (toc.length) {
      drawer.createDiv({ cls: "qed-reader-toc-title", text: "Contents" });
      const list = drawer.createDiv({ cls: "qed-reader-toc" });
      for (const h of toc) {
        const b = list.createEl("button", { cls: `qed-reader-toc-item is-h${h.level}`, text: String(h.heading), attr: { type: "button" } });
        b.addEventListener("click", () => {
          this.scrollToHeading(h.heading);
          this.toggleDrawer(false);
        });
      }
    }
  }

  toggleDrawer(force) {
    this.drawerOpen = typeof force === "boolean" ? force : !this.drawerOpen;
    if (this._drawer) {
      this._drawer.toggleClass("is-open", this.drawerOpen);
      if (this._drawer.setAttr) this._drawer.setAttr("aria-hidden", this.drawerOpen ? "false" : "true");
    }
    const btn = this.contentEl.querySelector ? this.contentEl.querySelector(".qed-reader-info") : null;
    if (btn) {
      btn.toggleClass("is-on", this.drawerOpen);
      if (btn.setAttr) btn.setAttr("aria-expanded", this.drawerOpen ? "true" : "false");
    }
    return this.drawerOpen;
  }

  scrollToHeading(text) {
    const body = this.contentEl.querySelector ? this.contentEl.querySelector(".qed-reader-body") : null;
    if (!body || typeof body.querySelectorAll !== "function") return false;
    const want = String(text || "").trim().toLowerCase();
    const heads = [...body.querySelectorAll("h1, h2, h3, h4, h5, h6")];
    const hit = heads.find((h) => {
      const dh = typeof h.getAttribute === "function" ? h.getAttribute("data-heading") : null;
      return String(dh || h.textContent || "").trim().toLowerCase() === want;
    });
    if (!hit) return false;
    if (typeof hit.scrollIntoView === "function") hit.scrollIntoView({ block: "start", behavior: "smooth" });
    return true;
  }

  _updateProgress() {
    const s = this._scroll;
    if (!s || !this._progress || !this._progress.style) return;
    const range = (s.scrollHeight || 0) - (s.clientHeight || 0);
    const pct = range > 0 ? Math.min(1, Math.max(0, (s.scrollTop || 0) / range)) : 0;
    const w = `${Math.round(pct * 100)}%`;
    if (typeof this._progress.style.setProperty === "function") this._progress.style.setProperty("width", w);
    else this._progress.style.width = w;
  }
}

class QedSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this._redrawHandle = null;
  }

  display() {
    const { containerEl } = this;
    const s = this.plugin.data.settings;
    containerEl.empty();
    const update = () => {
      this.plugin.saveProgress();
      window.clearTimeout(this._redrawHandle);
      this._redrawHandle = window.setTimeout(() => this.plugin.refreshAll(), 200);
    };

    new Setting(containerEl)
      .setName("Home view mode")
      .setDesc("Final focus puts the 7 L27 skills, due reviews, and 4-day sprint plan above the fold.")
      .addDropdown((d) =>
        d
          .addOption("final", "Final focus")
          .addOption("full", "Full course")
          .setValue(s.homeMode || "final")
          .onChange((v) => {
            s.homeMode = v === "full" ? "full" : "final";
            update();
          })
      );
    new Setting(containerEl)
      .setName("Exam label")
      .addText((t) => t.setValue(s.examLabel).onChange((v) => ((s.examLabel = v || "Final exam"), update())));
    new Setting(containerEl)
      .setName("Exam date and time")
      .setDesc(
        "Local time, YYYY-MM-DDTHH:MM. The class sitting is 4:15-6:15 pm on Tuesday, December 15, 2026, Burchard 430 (CS 810-B L27 slide 27). Change it if your sitting differs."
      )
      .addText((t) => t.setValue(s.examAt).onChange((v) => ((s.examAt = v.trim()), update())));
    new Setting(containerEl)
      .setName("Exam note")
      .setDesc("Shown under the countdown, for example the room or the notes rule.")
      .addText((t) => t.setValue(s.examNote).onChange((v) => ((s.examNote = v), update())));
    new Setting(containerEl)
      .setName("Practice-final minutes")
      .setDesc("The official practice final allows 150 minutes (L27 lists a two-hour slot for the class sitting).")
      .addText((t) =>
        t.setValue(String(s.practiceMinutes)).onChange((v) => {
          const n = parseInt(v, 10);
          if (n > 0) (s.practiceMinutes = n), update();
        })
      );
    new Setting(containerEl)
      .setName("Student work folder")
      .setDesc("Folder for proof attempts, paper scans, exam reports, and Notes Sheet Patches (never inside wiki/).")
      .addText((t) =>
        t.setValue(s.workFolder || "my-work").onChange((v) => {
          const clean = v.trim().replace(/^\/+|\/+$/g, "");
          if (clean && clean !== "wiki" && !clean.startsWith("wiki/") && !clean.includes("..")) {
            s.workFolder = clean;
            update();
          }
        })
      );
    new Setting(containerEl)
      .setName("Write Markdown attempt logs")
      .setDesc("Save graded attempts and exam reports as Markdown notes under your work folder.")
      .addToggle((t) =>
        t.setValue(s.writeMarkdownLogs !== false).onChange((v) => {
          s.writeMarkdownLogs = v;
          update();
        })
      );
    new Setting(containerEl)
      .setName("Open home on startup")
      .addToggle((t) => t.setValue(s.openOnStartup).onChange((v) => ((s.openOnStartup = v), update())));
    const chat = (s.chat = Object.assign({}, DEFAULT_CHAT_SETTINGS, s.chat || {}));
    const client = this.plugin.brainClient;
    const detected = client ? client.brainRoot() : null;
    new Setting(containerEl).setName("Math-Brain chat").setHeading();
    const setupNow = client ? client.setup : null;
    const setupDesc = !setupNow
      ? "Not checked yet. Checks that Obsidian is on the desktop, that Claude Code is installed, and that you are signed in."
      : setupNow.ok
        ? `Ready: Claude Code ${setupNow.version || ""}${setupNow.authMethod ? `, signed in via ${setupNow.authMethod}` : ""}.`
        : setupNow.stage === "login"
          ? "Claude Code is installed but not signed in. Run `claude auth login` in Terminal, then check again."
          : setupNow.stage === "command"
            ? "Claude Code was not found. Install it, or set its full path below, then check again."
            : "Needs Obsidian on the desktop.";
    new Setting(containerEl)
      .setName("Setup status")
      .setDesc(setupDesc)
      .addButton((b) =>
        b.setButtonText("Check now").onClick(async () => {
          if (!client) return;
          await client.checkSetup({ force: true });
          this.display();
        })
      );
    new Setting(containerEl)
      .setName("Claude Code command")
      .setDesc("The chat runs Claude Code on this vault, read-only. Install Claude Code and run it once in Terminal to log in; each answer uses your own login.")
      .addText((t) =>
        t.setPlaceholder("claude").setValue(chat.command === "claude" ? "" : chat.command || "").onChange((v) => {
          chat.command = v.trim() || "claude";
          if (client) {
            client.forgetResolved();
            client.setup = null;
          }
          update();
        })
      );
    new Setting(containerEl)
      .setName("Model")
      .setDesc("Blank uses your Claude Code default. Examples: sonnet, opus.")
      .addText((t) =>
        t.setPlaceholder("default").setValue(chat.model || "").onChange((v) => {
          chat.model = v.trim();
          update();
        })
      );
    new Setting(containerEl)
      .setName("Grading model")
      .setDesc("Used by Get Math-Brain feedback. A fast model keeps grading under a minute; blank uses your Claude Code default.")
      .addText((t) =>
        t.setPlaceholder("sonnet").setValue(chat.gradeModel == null ? "sonnet" : chat.gradeModel).onChange((v) => {
          chat.gradeModel = v.trim();
          update();
        })
      );
    new Setting(containerEl)
      .setName("Grading depth")
      .setDesc("Fast grades from the rubric, the reference solution and the course's grading conventions in one step (about 6 seconds). Thorough reads Grader Insights, the Proof Toolkit and the source note first (about 13 seconds).")
      .addDropdown((d) =>
        d
          .addOption("fast", "Fast")
          .addOption("thorough", "Thorough")
          .setValue(chat.gradeDepth === "thorough" ? "thorough" : "fast")
          .onChange((v) => {
            chat.gradeDepth = v === "thorough" ? "thorough" : "fast";
            update();
          })
      );
    new Setting(containerEl)
      .setName("Brain folder")
      .setDesc(
        `The folder that holds the brain's SKILL.md; blank auto-detects. ${
          detected && detected.skillPath ? `Detected: ${detected.dir} (${detected.how}).` : "Not found: answers use the vault notes only."
        }`
      )
      .addText((t) =>
        t.setPlaceholder("auto").setValue(chat.brainRoot || "").onChange((v) => {
          chat.brainRoot = v.trim();
          update();
        })
      );
    new Setting(containerEl)
      .setName("Links in answers open in")
      .setDesc("A note card is a scrollable reading view with the metadata in a drawer; Cmd/Ctrl-click always opens the editor.")
      .addDropdown((d) =>
        d
          .addOption("card", "Note card")
          .addOption("editor", "Editor tab")
          .setValue(chat.linkTarget === "editor" ? "editor" : "card")
          .onChange((v) => {
            chat.linkTarget = v === "editor" ? "editor" : "card";
            update();
          })
      );
    new Setting(containerEl)
      .setName("Include the open note")
      .setDesc("Tell Math-Brain which note you are reading with each message, so answers refer to it.")
      .addToggle((t) =>
        t.setValue(chat.includeOpenNote !== false).onChange((v) => {
          chat.includeOpenNote = v;
          update();
        })
      );
    new Setting(containerEl)
      .setName("Forget chat")
      .setDesc("Clears the transcript and starts a fresh Claude session next time. Saved chat notes under your work folder stay.")
      .addButton((b) =>
        b.setButtonText("Forget").onClick(() => {
          this.plugin.resetChat();
          new Notice("Math-Brain chat cleared.");
        })
      );

    new Setting(containerEl)
      .setName("Reset progress")
      .setDesc("Clears lecture progress, proof attempts, fading stages, spaced reviews, and streak. Notes are never touched.")
      .addButton((b) =>
        b
          .setButtonText("Reset")
          .setWarning()
          .onClick(() => {
            if (b.buttonEl.dataset.armed !== "1") {
              b.buttonEl.dataset.armed = "1";
              b.setButtonText("Click again to confirm");
              return;
            }
            Object.assign(this.plugin.data, {
              lectures: {},
              activity: {},
              last: null,
              quizAnswered: 0,
              timer: null,
              attempts: {},
              attemptLog: [],
              skills: {},
              reviews: {},
              papers: [],
              notesPatches: [],
              activeSitting: null,
              drillWork: {},
            });
            update();
            new Notice("Q.E.D. progress reset.");
            this.display();
          })
      );
  }
}

module.exports = QedHomePlugin;
Object.assign(QedHomePlugin, {
  QedHomeView,
  QedStudioView,
  QedChatView,
  MathBrainClient,
  CHAT_VIEW_TYPE,
  DEFAULT_CHAT_SETTINGS,
  QUIZ_RUBRIC,
  GRADER_PRINCIPLE_NOTES,
  normalizeMath,
  protectTablePipes,
  stripBanner,
  svgFenceBlocks,
  sanitizeSvgMarkup,
  inlineSvgFences,
  mountSvgFigures,
  openSvgFenceStart,
  appendDrawingPlaceholder,
  openMathStart,
  holdOpenTableRow,
  trimDanglingTail,
  repairSvgRoot,
  bytesToBase64,
  shrinkImage,
  prepareChatImage,
  FigureLightbox,
  bindFigureLightbox,
  QedReaderView,
  READER_VIEW_TYPE,
  renderSetupHelp,
  SETUP_INSTALL,
  QuizModal,
  LectureModal,
  TimerModal,
  DueReviewModal,
  CourseIndex,
  WorkStore,
  RUBRICS,
  SCAFFOLD_TEMPLATES,
  FINAL_SKILLS,
  OFF_FINAL,
  OFF_FINAL_BANK,
  SKILL_BANK_MAP,
  STAGE_DELAYS_MS,
  computeRubricScore,
  prettyImageName,
});

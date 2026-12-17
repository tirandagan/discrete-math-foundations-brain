/*
 * Q.E.D. Home: the chalkboard home screen for the Discrete Math Foundations Brain.
 *
 * Plain CommonJS, no build step, no network. Progress lives in this plugin's
 * data.json (gitignored); notes are never modified. The vault works fully
 * without this plugin.
 */
"use strict";

const {
  Component,
  ItemView,
  MarkdownRenderer,
  Modal,
  Notice,
  Plugin,
  PluginSettingTab,
  Setting,
  TFile,
  setIcon,
} = require("obsidian");

const VIEW_TYPE = "qed-home";
const DAY_MS = 24 * 60 * 60 * 1000;
const EXAM_WINDOW_MS = 3 * 60 * 60 * 1000;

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
const STUDY_TYPES = new Set(["lecture", "concept", "homework", "exam", "study"]);
const SETTINGS_VERSION = 2;

const DEFAULT_DATA = {
  settings: {
    examAt: "2026-12-15T16:15",
    examLabel: "Final exam",
    examNote: "Burchard 430 · one double-sided notes page",
    practiceMinutes: 150,
    openOnStartup: true,
  },
  lectures: {},
  activity: {},
  last: null,
  timer: null,
  quizAnswered: 0,
};

/* ---------- small helpers ---------- */

function dayKey(date) {
  const d = date || new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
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

function pad2(n) {
  return String(n).padStart(2, "0");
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

function prettyImageName(name) {
  return name
    .replace(/\.svg$/i, "")
    .replace(/-anim$/i, "")
    .replace(/^(L\d{2}|HW\d|PM|exam|study)-/i, "")
    .replace(/-/g, " ");
}

async function renderMarkdown(app, markdown, el, sourcePath, component) {
  if (MarkdownRenderer.render) {
    await MarkdownRenderer.render(app, markdown, el, sourcePath, component);
  } else {
    await MarkdownRenderer.renderMarkdown(markdown, el, sourcePath, component);
  }
}

/* ---------- vault reading ---------- */

class CourseIndex {
  constructor(app) {
    this.app = app;
    this.contentCache = new Map();
  }

  invalidate(path) {
    this.contentCache.delete(path);
  }

  lectures() {
    const out = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
      if (!fm || fm.type !== "lecture") continue;
      const number = Number(fm.lecture) || Number((file.basename.match(/^L(\d+)/) || [])[1]) || 0;
      out.push({ file, number, module: Number(fm.module) || 0, title: file.basename });
    }
    return out.sort((a, b) => a.number - b.number);
  }

  findNote(basename) {
    return this.app.metadataCache.getFirstLinkpathDest(basename, "");
  }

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

  /** Self-check callouts: `> [!question]- Q1. prompt` followed by `> answer` lines. */
  async selfChecks(file) {
    const lines = (await this.read(file)).split("\n");
    const start = lines.findIndex((l) => /^##\s+Self-check/i.test(l));
    if (start < 0) return [];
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
    return checks.map((c) => ({ id: c.id, prompt: c.prompt, answer: c.answer.join("\n").trim() }));
  }

  /** Misconception entries: `**M1.1. claim**` then `- ...` bullets. */
  async misconceptions() {
    const file = this.findNote("Misconception Catalog");
    if (!file) return [];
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
    return out.map((m) => ({ id: m.id, claim: m.claim, body: m.body.join("\n"), path: file.path }));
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

/* ---------- the plugin ---------- */

module.exports = class QedHomePlugin extends Plugin {
  async onload() {
    await this.loadState();
    this.course = new CourseIndex(this.app);

    this.registerView(VIEW_TYPE, (leaf) => new QedHomeView(leaf, this));
    this.addRibbonIcon("sigma", "Open Q.E.D. home", () => this.activateHome());
    this.addSettingTab(new QedSettingTab(this.app, this));

    this.lectureStatus = this.addStatusBarItem();
    this.lectureStatus.addClass("qed-status", "mod-clickable");
    this.lectureStatus.addEventListener("click", () => this.openLectureModal());
    this.timerStatus = this.addStatusBarItem();
    this.timerStatus.addClass("qed-status", "qed-timer", "mod-clickable");
    this.timerStatus.addEventListener("click", () => this.stopTimer(true));

    this.addCommands();
    this.registerMarkdownPostProcessor((el, ctx) => this.decorateSelfChecks(el, ctx));

    this.registerEvent(this.app.workspace.on("file-open", (file) => this.handleFileOpen(file)));
    this.registerEvent(this.app.vault.on("modify", (file) => this.course.invalidate(file.path)));
    this.registerInterval(window.setInterval(() => this.tickTimer(), 1000));

    this.app.workspace.onLayoutReady(() => {
      this.refreshLectureStatus();
      this.tickTimer();
      if (this.data.settings.openOnStartup) this.activateHome();
    });
  }

  onunload() {
    window.clearTimeout(this.saveHandle);
  }

  /* ----- state ----- */

  async loadState() {
    const saved = (await this.loadData()) || {};
    this.data = Object.assign({}, DEFAULT_DATA, saved);
    this.data.settings = Object.assign({}, DEFAULT_DATA.settings, saved.settings || {});
    this.data.lectures = saved.lectures || {};
    this.data.activity = saved.activity || {};
    if ((saved.settingsVersion || 1) < 2 && Number(this.data.settings.practiceMinutes) === 120) {
      this.data.settings.practiceMinutes = 150; // the official practice final runs 150 minutes
    }
    this.data.settingsVersion = SETTINGS_VERSION;
  }

  saveProgress() {
    window.clearTimeout(this.saveHandle);
    this.saveHandle = window.setTimeout(() => this.saveData(this.data), 400);
  }

  lectureState(path) {
    if (!this.data.lectures[path]) this.data.lectures[path] = { visited: 0, checks: {}, mastered: false };
    return this.data.lectures[path];
  }

  bumpActivity() {
    const key = dayKey();
    this.data.activity[key] = (this.data.activity[key] || 0) + 1;
  }

  setCheck(path, id, value) {
    const state = this.lectureState(path);
    if (value) state.checks[id] = value;
    else delete state.checks[id];
    this.bumpActivity();
    this.saveProgress();
    this.refreshAll();
  }

  toggleMastered(path) {
    const state = this.lectureState(path);
    state.mastered = !state.mastered;
    this.bumpActivity();
    this.saveProgress();
    this.refreshAll();
    return state.mastered;
  }

  /** Score in [0, 1] and a display status for one lecture. */
  async lectureProgress(lecture) {
    const checks = await this.course.selfChecks(lecture.file);
    const state = this.data.lectures[lecture.file.path] || { visited: 0, checks: {}, mastered: false };
    const got = checks.filter((c) => state.checks[c.id] === "got").length;
    const total = checks.length;
    const mastered = state.mastered || (total > 0 && got === total);
    const started = state.visited > 0 || Object.keys(state.checks).length > 0;
    const score = mastered ? 1 : (state.visited ? 0.2 : 0) + (total ? (0.8 * got) / total : 0);
    return { got, total, mastered, started, score, status: mastered ? "mastered" : started ? "progress" : "none" };
  }

  streak() {
    let count = 0;
    let day = new Date();
    if (!this.data.activity[dayKey(day)]) day = new Date(day.getTime() - DAY_MS);
    while (this.data.activity[dayKey(day)]) {
      count++;
      day = new Date(day.getTime() - DAY_MS);
    }
    return count;
  }

  /* ----- workspace ----- */

  /** Open a link without replacing the home tab: reuse a note tab, else open a new one. */
  async openFromHome(linktext, newLeaf) {
    const workspace = this.app.workspace;
    const noteLeaf = newLeaf ? null : workspace.getLeavesOfType("markdown")[0];
    const leaf = noteLeaf || workspace.getLeaf("tab");
    workspace.setActiveLeaf(leaf, { focus: true });
    await workspace.openLinkText(linktext, "", false);
  }

  async activateHome() {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    if (existing.length) {
      this.app.workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.setViewState({ type: VIEW_TYPE, active: true });
    this.app.workspace.revealLeaf(leaf);
  }

  refreshAll() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof QedHomeView) leaf.view.drawHome();
    }
    this.refreshLectureStatus();
    document.querySelectorAll(".qed-chip").forEach((chip) => this.paintChip(chip));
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
    // Course concept cards carry a module; scaffold notes typed "concept" (e.g. Best Practices Kernel) do not.
    if (fm && STUDY_TYPES.has(fm.type) && (fm.type !== "concept" || fm.module != null)) {
      this.data.last = { path: file.path, at: Date.now() };
      this.bumpActivity();
      this.saveProgress();
    }
    this.refreshLectureStatus();
  }

  currentLecture() {
    const file = this.app.workspace.getActiveFile();
    if (!file) return null;
    return this.course.lectures().find((l) => l.file.path === file.path) || null;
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

  openLectureModal() {
    const lecture = this.currentLecture();
    if (lecture) new LectureModal(this, lecture).open();
  }

  /* ----- self-check chips inside lecture notes ----- */

  decorateSelfChecks(el, ctx) {
    const fm = ctx.frontmatter || this.app.metadataCache.getCache(ctx.sourcePath)?.frontmatter;
    if (!fm || fm.type !== "lecture") return;
    el.querySelectorAll('.callout[data-callout="question"]').forEach((callout) => {
      const title = callout.querySelector(".callout-title");
      if (!title || title.querySelector(".qed-chip")) return;
      const match = (title.textContent || "").match(/\bQ(\d+)\./);
      if (!match) return;
      const chip = title.createSpan({ cls: "qed-chip" });
      chip.dataset.path = ctx.sourcePath;
      chip.dataset.check = `Q${match[1]}`;
      this.paintChip(chip);
      const swallow = (evt) => {
        evt.preventDefault();
        evt.stopPropagation();
      };
      chip.addEventListener("mousedown", swallow);
      chip.addEventListener("click", (evt) => {
        swallow(evt);
        const state = this.lectureState(chip.dataset.path);
        const next = { undefined: "got", got: "again", again: undefined }[state.checks[chip.dataset.check]];
        this.setCheck(chip.dataset.path, chip.dataset.check, next);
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
    const pool = [];
    for (const lecture of this.course.lectures()) {
      if (filter && !filter(lecture)) continue;
      const state = this.data.lectures[lecture.file.path] || { visited: 0, checks: {} };
      for (const check of await this.course.selfChecks(lecture.file)) {
        pool.push({ lecture, check, mark: state.checks[check.id], visited: !!state.visited });
      }
    }
    return pool;
  }

  async startQuiz(filter, label) {
    const pool = await this.quizPool(filter);
    if (!pool.length) {
      new Notice("No self-check questions found for that scope.");
      return;
    }
    new QuizModal(this, pool, label || "All lectures").open();
  }

  /* ----- practice-final timer ----- */

  async startPracticeFinal(paper) {
    const note = this.course.findNote(paper || "Practice Final Exam");
    if (note) await this.openFromHome(note.path);
    const minutes = Number(this.data.settings.practiceMinutes) || 150;
    this.data.timer = { endsAt: Date.now() + minutes * 60 * 1000, minutes };
    this.bumpActivity();
    this.saveProgress();
    new Notice(`Practice final started: ${minutes} minutes. Click the timer in the status bar to stop.`);
    this.tickTimer();
  }

  stopTimer(announce) {
    if (!this.data.timer) return;
    this.data.timer = null;
    this.saveProgress();
    this.tickTimer();
    if (announce) new Notice("Practice-final timer stopped.");
  }

  tickTimer() {
    if (this.data.timer) {
      const left = this.data.timer.endsAt - Date.now();
      if (left <= 0) {
        this.data.timer = null;
        this.saveProgress();
        new Notice("⏱ Time! Pens down. Grade it with the rubric in the Practice Final Exam note.", 0);
      } else {
        this.timerStatus.show();
        this.timerStatus.setText(`⏱ ${formatDuration(left)}`);
        this.timerStatus.toggleClass("is-urgent", left < 10 * 60 * 1000);
        return;
      }
    }
    this.timerStatus.hide();
  }

  /* ----- commands ----- */

  addCommands() {
    this.addCommand({ id: "open-home", name: "Open home", callback: () => this.activateHome() });
    this.addCommand({ id: "quiz-me", name: "Quiz me (any lecture)", callback: () => this.startQuiz(null) });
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
    this.addCommand({ id: "practice-final", name: "Start timer: brain-authored mock final", callback: () => this.startPracticeFinal("Practice Final Exam") });
    this.addCommand({ id: "official-practice-final", name: "Start timer: official practice final", callback: () => this.startPracticeFinal("Practice Final Walkthrough") });
    this.addCommand({ id: "stop-timer", name: "Stop practice-final timer", callback: () => this.stopTimer(true) });
  }
};

/* ---------- home view ---------- */

class QedHomeView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.trapOffset = 0;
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
      const progress = new Map();
      for (const lecture of lectures) progress.set(lecture.file.path, await this.plugin.lectureProgress(lecture));

      this.renderHero(root, lectures, progress);
      const grid = root.createDiv({ cls: "qed-grid" });
      const main = grid.createDiv({ cls: "qed-side" });
      this.renderChain(main.createDiv({ cls: "qed-panel qed-chain" }), modules, progress);
      this.renderSkills(main.createDiv({ cls: "qed-panel qed-skills" }), lectures, progress);
      const side = grid.createDiv({ cls: "qed-side" });
      this.renderActions(side.createDiv({ cls: "qed-panel" }), lectures);
      await this.renderTrap(side.createDiv({ cls: "qed-panel qed-trap" }));
      this.renderPicture(side.createDiv({ cls: "qed-panel qed-picture" }));
      const bottom = root.createDiv({ cls: "qed-grid qed-bottom" });
      this.renderAreas(bottom.createDiv({ cls: "qed-panel" }));
      this.renderStreak(bottom.createDiv({ cls: "qed-panel" }));
      root.createDiv({ cls: "qed-footer", text: "Unofficial study aid · progress is stored locally in this vault's plugin data" });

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
  jumpTo(linktext, newLeaf) {
    this.plugin.openFromHome(linktext, newLeaf);
  }

  /* ----- hero ----- */

  renderHero(root, lectures, progress) {
    const hero = root.createDiv({ cls: "qed-hero" });
    const left = hero.createDiv({ cls: "qed-hero-text" });
    const hour = new Date().getHours();
    const greeting = hour < 5 ? "Still up?" : hour < 12 ? "Good morning." : hour < 18 ? "Good afternoon." : "Good evening.";
    left.createDiv({ cls: "qed-greeting", text: greeting });
    const title = left.createDiv({ cls: "qed-title" });
    title.createSpan({ text: "Q.E.D." });
    title.createSpan({ cls: "qed-title-sub", text: "Discrete Math Foundations · CS 810-B" });
    left.createDiv({ cls: "qed-tagline", text: "Read.  Picture.  Prove.  Practice.  Pass." });

    const all = [...progress.values()];
    const stats = left.createDiv({ cls: "qed-stats" });
    const stat = (value, label) => {
      const s = stats.createDiv({ cls: "qed-stat" });
      s.createDiv({ cls: "qed-stat-value", text: value });
      s.createDiv({ cls: "qed-stat-label", text: label });
    };
    stat(`${all.filter((p) => p.mastered).length}/${lectures.length}`, "lectures mastered");
    stat(`${all.reduce((n, p) => n + p.got, 0)}/${all.reduce((n, p) => n + p.total, 0)}`, "self-checks solid");
    stat(`${this.plugin.data.quizAnswered || 0}`, "quiz answers");
    stat(`${this.plugin.streak()}🔥`, "day streak");

    const overall = all.length ? all.reduce((n, p) => n + p.score, 0) / all.length : 0;
    const bar = left.createDiv({ cls: "qed-overall" });
    bar.createDiv({ cls: "qed-overall-fill" }).style.width = `${Math.round(overall * 100)}%`;
    bar.setAttr("aria-label", `Course progress ${Math.round(overall * 100)}%`);

    const clock = hero.createDiv({ cls: "qed-countdown" });
    clock.createDiv({ cls: "qed-countdown-label", text: this.plugin.data.settings.examLabel });
    this.countdownValue = clock.createDiv({ cls: "qed-countdown-value" });
    this.countdownNote = clock.createDiv({ cls: "qed-countdown-note" });
    this.countdownEl = clock;
  }

  updateCountdown() {
    if (!this.countdownValue) return;
    const at = new Date(this.plugin.data.settings.examAt);
    if (isNaN(at.getTime())) {
      this.countdownValue.setText("—");
      this.countdownNote.setText("Set the exam date in the plugin settings");
      return;
    }
    const left = at.getTime() - Date.now();
    const when = at.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    this.countdownEl.removeClass("is-today", "is-live", "is-done");
    if (left > 0) {
      this.countdownValue.setText(formatDuration(left));
      const note = this.plugin.data.settings.examNote;
      this.countdownNote.setText(note ? `${when} · ${note}` : when);
      if (dayKey(at) === dayKey()) this.countdownEl.addClass("is-today");
    } else if (-left < EXAM_WINDOW_MS) {
      this.countdownEl.addClass("is-live");
      this.countdownValue.setText("In progress");
      this.countdownNote.setText("You've done the work. Go prove it.");
    } else {
      this.countdownEl.addClass("is-done");
      this.countdownValue.setText("Done ∎");
      this.countdownNote.setText("Course complete. The brain stays here for review.");
    }
  }

  /* ----- proof chain ----- */

  renderChain(panel, modules, progress) {
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "The proof chain" });
    head.createSpan({ cls: "qed-panel-hint", text: `${modules.reduce((n, m) => n + m.lectures.length, 0)} lectures · click a station` });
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
        const station = track.createDiv({ cls: `qed-station is-${p.status}`, text: String(lecture.number) });
        if (lecture.file.path === lastPath) station.addClass("is-here");
        if (p.total && !p.mastered) station.style.setProperty("--qed-fill", `${Math.round((p.got / p.total) * 100)}%`);
        const off = OFF_FINAL.has(lecture.number);
        if (off) station.addClass("is-off");
        station.setAttr("aria-label", `${lecture.title}\n${p.got}/${p.total} self-checks${p.mastered ? " · mastered" : ""}${off ? "\nNot on the final (L27: no computability)" : ""}`);
        station.addEventListener("click", (evt) => this.jumpTo(lecture.file.path, evt.metaKey || evt.ctrlKey));
      });

      const tools = row.createDiv({ cls: "qed-module-tools" });
      const quiz = tools.createEl("button", { cls: "qed-icon-btn", attr: { "aria-label": `Quiz me on module ${mod.number}` } });
      setIcon(quiz, "dices");
      quiz.addEventListener("click", () => this.plugin.startQuiz((l) => l.module === mod.number, `Module ${mod.number}: ${mod.name}`));
      if (mod.quizHeading) {
        const sheet = tools.createEl("button", { cls: "qed-icon-btn", attr: { "aria-label": `Open Quiz ${mod.number} in Module Quizzes` } });
        setIcon(sheet, "list-checks");
        sheet.addEventListener("click", () => this.jumpTo(`Module Quizzes#${mod.quizHeading}`));
      }
    }

    const legend = panel.createDiv({ cls: "qed-legend" });
    for (const [cls, text] of [["none", "not started"], ["progress", "in progress"], ["mastered", "mastered"], ["here", "you were here"], ["off", "not on the final"]]) {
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
    if (pct > 0.004) svg.append(arc); // a zero-length round-capped arc would draw a dot
    el.appendChild(svg);
    el.createSpan({ cls: "qed-ring-label", text: label });
    el.setAttr("aria-label", `${Math.round(pct * 100)}% of module`);
  }

  /* ----- actions ----- */

  renderActions(panel, lectures) {
    panel.createDiv({ cls: "qed-panel-head" }).createSpan({ cls: "qed-panel-title", text: "Next moves" });
    const grid = panel.createDiv({ cls: "qed-actions" });
    const action = (icon, title, sub, onClick, primary) => {
      const btn = grid.createEl("button", { cls: `qed-action${primary ? " is-primary" : ""}` });
      setIcon(btn.createSpan({ cls: "qed-action-icon" }), icon);
      const text = btn.createSpan({ cls: "qed-action-text" });
      text.createSpan({ cls: "qed-action-title", text: title });
      text.createSpan({ cls: "qed-action-sub", text: sub });
      btn.addEventListener("click", onClick);
    };

    const last = this.plugin.data.last && this.app.vault.getAbstractFileByPath(this.plugin.data.last.path);
    if (last instanceof TFile) {
      action("play", "Continue", last.basename, () => this.jumpTo(last.path), true);
    } else if (lectures[0]) {
      action("play", "Start", lectures[0].title, () => this.jumpTo(lectures[0].file.path), true);
    }
    action("dices", "Quiz me", "a random self-check, weighted to your gaps", () => this.plugin.startQuiz(null));
    const minutes = this.plugin.data.settings.practiceMinutes;
    action("timer", "Official practice final", `${minutes} min timer + walkthrough`, () => this.plugin.startPracticeFinal("Practice Final Walkthrough"));
    action("file-pen-line", "Mock final", `${minutes} min, brain-authored`, () => this.plugin.startPracticeFinal("Practice Final Exam"));
    action("list-checks", "L27 review", "one worked exercise per skill", () => this.jumpTo("L27 Final Exam Review"));
    action("notebook-pen", "Notes sheet", "build your one double-sided page", () => this.jumpTo("Notes Sheet Guide"));
    action("route", "Review pack", "Final Exam Review Pack", () => this.jumpTo("Final Exam Review Pack"));
  }

  /* ----- final exam skills (L27) ----- */

  renderSkills(panel, lectures, progress) {
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Final exam skills" });
    head.createSpan({ cls: "qed-panel-hint", text: "L27 slide 2 · 5 × 20 points · 150 min" });
    const byNumber = new Map(lectures.map((l) => [l.number, l]));
    for (const skill of FINAL_SKILLS) {
      const mapped = skill.lectures.map((n) => byNumber.get(n)).filter(Boolean);
      const scores = mapped.map((l) => progress.get(l.file.path));
      const pct = scores.length ? scores.reduce((n, p) => n + p.score, 0) / scores.length : 0;
      const row = panel.createDiv({ cls: "qed-skill" });
      row.createSpan({ cls: "qed-skill-num", text: String(skill.n) });
      const body = row.createDiv({ cls: "qed-skill-body" });
      const title = body.createDiv({ cls: "qed-skill-title" });
      const link = title.createEl("a", { cls: "qed-link", text: skill.name });
      link.addEventListener("click", () => this.jumpTo(`L27 Final Exam Review#${skill.section}`));
      title.createSpan({ cls: `qed-skill-tested${skill.tested.startsWith("not") ? " is-gap" : ""}`, text: skill.tested });
      const bar = body.createDiv({ cls: "qed-skill-bar" });
      bar.createDiv({ cls: "qed-skill-fill" }).style.width = `${Math.round(pct * 100)}%`;
      const chips = row.createDiv({ cls: "qed-skill-chips" });
      for (const lecture of mapped) {
        const p = progress.get(lecture.file.path);
        const chip = chips.createSpan({ cls: `qed-skill-chip is-${p.status}`, text: `L${pad2(lecture.number)}` });
        chip.setAttr("aria-label", `${lecture.title}\n${p.got}/${p.total} self-checks`);
        chip.addEventListener("click", (evt) => this.jumpTo(lecture.file.path, evt.metaKey || evt.ctrlKey));
      }
      const quiz = row.createEl("button", { cls: "qed-icon-btn", attr: { "aria-label": `Quiz me on skill ${skill.n}` } });
      setIcon(quiz, "dices");
      quiz.addEventListener("click", () => this.plugin.startQuiz((l) => skill.lectures.includes(l.number), `Skill ${skill.n}: ${skill.name}`));
    }
    const off = panel.createDiv({ cls: "qed-skill is-off" });
    off.createSpan({ cls: "qed-skill-num", text: "8" });
    const offBody = off.createDiv({ cls: "qed-skill-body" });
    offBody.createDiv({ cls: "qed-skill-title", text: "Computability" });
    offBody.createDiv({ cls: "qed-muted", text: "\u201cNO COMPUTABILITY\u201d: L25 and L26 are not on the final" });
  }

  /* ----- trap of the day ----- */

  async renderTrap(panel) {
    const traps = await this.plugin.course.misconceptions();
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Today's trap" });
    if (!traps.length) {
      panel.createDiv({ cls: "qed-muted", text: "Misconception Catalog not found." });
      return;
    }
    const index = (hashString(dayKey()) + this.trapOffset) % traps.length;
    const trap = traps[index];
    const another = head.createEl("button", { cls: "qed-icon-btn", attr: { "aria-label": "Another trap" } });
    setIcon(another, "refresh-cw");
    another.addEventListener("click", () => {
      this.trapOffset++;
      this.drawHome();
    });
    const card = panel.createDiv({ cls: "qed-trap-card" });
    card.createDiv({ cls: "qed-trap-id", text: `${trap.id} · module ${trap.id.slice(1).split(".")[0]}` });
    const body = card.createDiv({ cls: "qed-trap-body" });
    await renderMarkdown(this.app, `**${trap.claim}**\n\n${trap.body}`, body, trap.path, this.renderChild);
    body.querySelectorAll("a.internal-link").forEach((a) =>
      a.addEventListener("click", (evt) => {
        evt.preventDefault();
        this.jumpTo(a.getAttribute("data-href") || a.textContent || "", evt.metaKey || evt.ctrlKey);
      })
    );
  }

  /* ----- picture of the day ----- */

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
      const link = caption.createEl("a", { cls: "qed-link", text: target ? `open ${prefix} →` : `open ${prefix} walkthrough →` });
      link.addEventListener("click", () => this.jumpTo(target ? target.file.path : `${prefix} Walkthrough`));
    }
  }

  /* ----- content areas ----- */

  renderAreas(panel) {
    panel.createDiv({ cls: "qed-panel-head" }).createSpan({ cls: "qed-panel-title", text: "Content areas" });
    const grid = panel.createDiv({ cls: "qed-areas" });
    for (const area of CONTENT_AREAS) {
      const count = this.plugin.course.folderFiles(area.folder, area.images).length;
      const tile = grid.createEl("button", { cls: "qed-area" });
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

  /* ----- streak ----- */

  renderStreak(panel) {
    const head = panel.createDiv({ cls: "qed-panel-head" });
    head.createSpan({ cls: "qed-panel-title", text: "Study streak" });
    head.createSpan({ cls: "qed-panel-hint", text: "last 4 weeks" });
    const grid = panel.createDiv({ cls: "qed-heat" });
    const today = new Date();
    const activity = this.plugin.data.activity;
    const max = Math.max(1, ...Object.values(activity));
    for (let i = 27; i >= 0; i--) {
      const day = new Date(today.getTime() - i * DAY_MS);
      const n = activity[dayKey(day)] || 0;
      const level = n === 0 ? 0 : Math.min(4, 1 + Math.floor((n / max) * 3.999));
      const cell = grid.createDiv({ cls: `qed-heat-cell l${level}${i === 0 ? " is-today" : ""}` });
      cell.setAttr("aria-label", `${day.toDateString()}: ${n} study actions`);
    }
    const streak = this.plugin.streak();
    panel.createDiv({
      cls: "qed-muted",
      text: streak ? `${streak}-day streak. Keep the chain unbroken.` : "Open a lecture or answer a quiz to start a streak.",
    });
  }
}

/* ---------- quiz modal ---------- */

class QuizModal extends Modal {
  constructor(plugin, pool, label) {
    super(plugin.app);
    this.plugin = plugin;
    this.pool = pool;
    this.label = label;
    this.asked = 0;
    this.correct = 0;
    this.keyHandler = (evt) => this.onKey(evt);
  }

  onOpen() {
    this.modalEl.addClass("qed-modal");
    document.addEventListener("keydown", this.keyHandler, true);
    this.nextQuestion();
  }

  onClose() {
    document.removeEventListener("keydown", this.keyHandler, true);
    if (this.component) this.component.unload();
    this.contentEl.empty();
  }

  onKey(evt) {
    if (evt.target instanceof HTMLInputElement || evt.target instanceof HTMLTextAreaElement) return;
    if (evt.key === " " && !this.revealed) {
      evt.preventDefault();
      this.revealAnswer();
    } else if (this.revealed && evt.key === "1") this.grade("got");
    else if (this.revealed && evt.key === "2") this.grade("again");
  }

  pick() {
    const weight = (item) => {
      if (item === this.currentItem) return 0;
      if (OFF_FINAL.has(item.lecture.number) && this.pool.some((x) => !OFF_FINAL.has(x.lecture.number))) return 0.1;
      if (item.mark === "again") return 4;
      if (item.mark === "got") return 0.4;
      return item.visited ? 2.5 : 1;
    };
    return pickWeighted(this.pool, weight);
  }

  async nextQuestion() {
    this.currentItem = this.pick();
    this.revealed = false;
    if (this.component) this.component.unload();
    this.component = new Component();
    this.component.load();
    const { lecture, check } = this.currentItem;
    const el = this.contentEl;
    el.empty();

    const head = el.createDiv({ cls: "qed-quiz-head" });
    head.createSpan({ cls: "qed-quiz-scope", text: `Quiz me · ${this.label}` });
    head.createSpan({ cls: "qed-quiz-score", text: this.asked ? `${this.correct}/${this.asked} solid` : "" });

    const source = el.createDiv({ cls: "qed-quiz-source" });
    const link = source.createEl("a", { cls: "qed-link", text: `${lecture.title} · Self-check ${check.id}` });
    link.addEventListener("click", () => {
      this.close();
      this.plugin.openFromHome(`${lecture.file.path}#Self-check`);
    });

    const prompt = el.createDiv({ cls: "qed-quiz-prompt" });
    await renderMarkdown(this.app, check.prompt, prompt, lecture.file.path, this.component);

    this.answerEl = el.createDiv({ cls: "qed-quiz-answer" });
    this.answerEl.createDiv({ cls: "qed-muted", text: "Work it out on paper first. Then reveal." });

    const buttons = el.createDiv({ cls: "qed-quiz-buttons" });
    this.revealBtn = buttons.createEl("button", { cls: "mod-cta", text: "Reveal answer  (space)" });
    this.revealBtn.addEventListener("click", () => this.revealAnswer());
  }

  async revealAnswer() {
    if (this.revealed) return;
    this.revealed = true;
    const { lecture, check } = this.currentItem;
    this.answerEl.empty();
    this.answerEl.addClass("is-revealed");
    await renderMarkdown(this.app, check.answer || "_No answer recorded in the note._", this.answerEl, lecture.file.path, this.component);
    const buttons = this.revealBtn.parentElement;
    buttons.empty();
    const got = buttons.createEl("button", { cls: "mod-cta qed-got", text: "✓ Got it  (1)" });
    got.addEventListener("click", () => this.grade("got"));
    const again = buttons.createEl("button", { cls: "qed-again", text: "↺ Not yet  (2)" });
    again.addEventListener("click", () => this.grade("again"));
  }

  grade(mark) {
    const { lecture, check } = this.currentItem;
    this.asked++;
    if (mark === "got") this.correct++;
    this.currentItem.mark = mark;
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
  }

  async onOpen() {
    this.modalEl.addClass("qed-modal");
    this.component = new Component();
    this.component.load();
    await this.drawList();
  }

  onClose() {
    this.component.unload();
    this.contentEl.empty();
  }

  async drawList() {
    const { lecture, plugin } = this;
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
      const chip = row.createSpan({ cls: "qed-chip" });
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
    }

    const buttons = el.createDiv({ cls: "qed-quiz-buttons" });
    const quiz = buttons.createEl("button", { cls: "mod-cta", text: "Quiz me on this lecture" });
    quiz.addEventListener("click", () => {
      this.close();
      plugin.startQuiz((l) => l.file.path === lecture.file.path, lecture.title);
    });
    const mastered = buttons.createEl("button", { text: state.mastered ? "Unmark mastered" : "Mark mastered ∎" });
    mastered.addEventListener("click", async () => {
      plugin.toggleMastered(lecture.file.path);
      await this.drawList();
    });
  }
}

/* ---------- settings ---------- */

class QedSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    const s = this.plugin.data.settings;
    containerEl.empty();
    const update = () => {
      this.plugin.saveProgress();
      this.plugin.refreshAll();
    };

    new Setting(containerEl)
      .setName("Exam label")
      .addText((t) => t.setValue(s.examLabel).onChange((v) => ((s.examLabel = v || "Final exam"), update())));
    new Setting(containerEl)
      .setName("Exam date and time")
      .setDesc("Local time, YYYY-MM-DDTHH:MM. The class sitting is 4:15-6:15 pm on Tuesday, December 15, 2026, Burchard 430 (CS 810-B L27 slide 27). Change it if your sitting differs.")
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
      .setName("Open home on startup")
      .addToggle((t) => t.setValue(s.openOnStartup).onChange((v) => ((s.openOnStartup = v), update())));
    new Setting(containerEl)
      .setName("Reset progress")
      .setDesc("Clears lecture progress, self-check marks, quiz count and streak. Notes are never touched.")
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
            Object.assign(this.plugin.data, { lectures: {}, activity: {}, last: null, quizAnswered: 0, timer: null });
            update();
            new Notice("Q.E.D. progress reset.");
            this.display();
          })
      );
  }
}

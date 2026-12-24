import { describe, test, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { EventEmitter } from "node:events";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const VAULT_DIR = path.join(REPO_ROOT, "assets", "template-brain");
const PLUGIN_DIR = path.join(VAULT_DIR, ".obsidian", "plugins", "qed-home");
const MAIN_JS_PATH = path.join(PLUGIN_DIR, "main.js");
const STYLES_CSS_PATH = path.join(PLUGIN_DIR, "styles.css");

const MY_WORK_EXISTED_BEFORE = fs.existsSync(path.join(VAULT_DIR, "my-work"));

const REQUIRED_EXPORTS = [
  "QedHomeView",
  "QedStudioView",
  "QedChatView",
  "MathBrainClient",
  "CHAT_VIEW_TYPE",
  "DEFAULT_CHAT_SETTINGS",
  "normalizeMath",
  "stripBanner",
  "QuizModal",
  "LectureModal",
  "TimerModal",
  "DueReviewModal",
  "CourseIndex",
  "WorkStore",
  "RUBRICS",
  "SCAFFOLD_TEMPLATES",
  "FINAL_SKILLS",
  "OFF_FINAL",
  "OFF_FINAL_BANK",
  "SKILL_BANK_MAP",
  "STAGE_DELAYS_MS",
  "computeRubricScore",
  "prettyImageName",
];

const FORBIDDEN_PF_SPOILERS = [
  "**Solution",
  "PF-practice-final-mst.svg",
  "total weight 65",
  "1^{p+2}",
  "d_1(-1)^n",
];

const EXPECTED_SKILL_BANK_MAP = {
  1: [45, 46, 47, 48, 52, 55, 56, 57],
  2: [49, 50, 51, 87],
  3: [54, 84, 85],
  4: [53, 86],
  5: [58, 59, 60, 61, 62, 63, 64, 65, 71],
  6: [66, 67, 68, 69, 70, 72],
  7: [73, 74, 75, 76, 77, 78],
};

/* ---------- helpers ---------- */

function normalizeVaultPath(p) {
  return String(p || "")
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/\/+/g, "/")
    .replace(/\/$/, "");
}

function flushMicrotasks() {
  return new Promise((resolve) => setImmediate(resolve));
}

function withMockNow(ms, fn) {
  const realNow = Date.now;
  Date.now = () => ms;
  try {
    return fn();
  } finally {
    Date.now = realNow;
  }
}

async function withMockNowAsync(ms, fn) {
  const realNow = Date.now;
  Date.now = () => ms;
  try {
    return await fn();
  } finally {
    Date.now = realNow;
  }
}

function callRubricScore(computeRubricScore, rubricId, ids, targetMax) {
  try {
    return computeRubricScore(rubricId, new Set(ids), targetMax);
  } catch (err) {
    if (err instanceof TypeError) {
      return computeRubricScore(rubricId, [...ids], targetMax);
    }
    throw err;
  }
}

/* ---------- extended DOM shim ---------- */

function splitSelectorList(selector) {
  const parts = [];
  let depth = 0;
  let cur = "";
  for (const ch of selector) {
    if (ch === "[" || ch === "(") depth++;
    else if (ch === "]" || ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function matchesSimple(el, simple) {
  if (!simple) return true;
  let rest = simple.trim();

  // Handle :not(...)
  const notRe = /:not\(([^)]+)\)/g;
  const notExprs = [];
  rest = rest.replace(notRe, (_, inner) => {
    notExprs.push(inner.trim());
    return "";
  });
  for (const expr of notExprs) {
    if (matchesSimple(el, expr)) return false;
  }

  // Pseudo-classes
  if (rest.includes(":checked")) {
    if (!el.checked) return false;
    rest = rest.replace(/:checked/g, "");
  }
  if (rest.includes(":disabled")) {
    if (!el.disabled) return false;
    rest = rest.replace(/:disabled/g, "");
  }

  // Attribute selectors
  const attrRe = /\[([^\]=]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]/g;
  let m;
  while ((m = attrRe.exec(rest)) !== null) {
    const key = m[1].trim();
    const expected = m[2] ?? m[3] ?? m[4];
    const actual = el.getAttribute(key);
    if (expected === undefined) {
      if (actual === undefined || actual === null) return false;
    } else if (String(actual) !== expected) {
      return false;
    }
  }
  rest = rest.replace(attrRe, "");

  // Tag, #id, .class
  const tokens = rest.match(/[#.][^#.]+|[^#.]+/g) || [];
  for (const tok of tokens) {
    if (tok.startsWith(".")) {
      if (!el.classes.has(tok.slice(1))) return false;
    } else if (tok.startsWith("#")) {
      if (el.attrs.id !== tok.slice(1)) return false;
    } else if (tok !== "*") {
      if (el.tag.toLowerCase() !== tok.toLowerCase()) return false;
    }
  }
  return true;
}

function matchesCompound(el, selector) {
  // Tokenize descendant and direct-child combinators
  const tokens = [];
  let buf = "";
  let bracketDepth = 0;
  for (let i = 0; i < selector.length; i++) {
    const ch = selector[i];
    if (ch === "[" || ch === "(") bracketDepth++;
    else if (ch === "]" || ch === ")") bracketDepth = Math.max(0, bracketDepth - 1);
    if (bracketDepth === 0 && ch === ">") {
      if (buf.trim()) tokens.push(buf.trim());
      tokens.push(">");
      buf = "";
    } else if (bracketDepth === 0 && /\s/.test(ch)) {
      if (buf.trim()) {
        tokens.push(buf.trim());
        buf = "";
      }
    } else {
      buf += ch;
    }
  }
  if (buf.trim()) tokens.push(buf.trim());
  if (!tokens.length) return false;

  let idx = tokens.length - 1;
  if (!matchesSimple(el, tokens[idx])) return false;
  idx--;
  let cur = el;
  while (idx >= 0) {
    if (tokens[idx] === ">") {
      idx--;
      cur = cur.parentElement;
      if (!cur || !matchesSimple(cur, tokens[idx])) return false;
      idx--;
    } else {
      let p = cur.parentElement;
      let found = null;
      while (p) {
        if (matchesSimple(p, tokens[idx])) {
          found = p;
          break;
        }
        p = p.parentElement;
      }
      if (!found) return false;
      cur = found;
      idx--;
    }
  }
  return true;
}

function createElementForTag(tag) {
  const lower = String(tag || "div").toLowerCase();
  if (lower === "input") return new HTMLInputElement("input");
  if (lower === "textarea") return new HTMLTextAreaElement("textarea");
  return new El(lower);
}

class El {
  constructor(tag = "div") {
    this.tag = String(tag).toLowerCase();
    this.tagName = this.tag.toUpperCase();
    this.children = [];
    this.classes = new Set();
    this.attrs = {};
    this.dataset = new Proxy(
      {},
      {
        get: (target, prop) => target[prop],
        set: (target, prop, val) => {
          target[prop] = String(val);
          const attrName = "data-" + String(prop).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
          this.attrs[attrName] = String(val);
          return true;
        },
        deleteProperty: (target, prop) => {
          delete target[prop];
          const attrName = "data-" + String(prop).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
          delete this.attrs[attrName];
          return true;
        },
      }
    );
    this.text = "";
    this.value = "";
    this.checked = false;
    this.disabled = false;
    this.hidden = false;
    this.open = false;
    this.files = [];
    this.selectionStart = 0;
    this.selectionEnd = 0;
    this.focused = false;
    this.listeners = {};
    this.parentElement = null;
    const st = {};
    st.setProperty = (k, v) => {
      st[k] = v;
    };
    st.removeProperty = (k) => {
      delete st[k];
    };
    this.style = st;
    this.classList = {
      add: (...cs) => this.addClass(...cs),
      remove: (...cs) => this.removeClass(...cs),
      toggle: (c, force) => {
        const on = force === undefined ? !this.classes.has(c) : Boolean(force);
        this.toggleClass(c, on);
        return on;
      },
      contains: (c) => this.classes.has(c),
      [Symbol.iterator]: () => this.classes[Symbol.iterator](),
    };
  }

  get className() {
    return [...this.classes].join(" ");
  }

  set className(val) {
    this.classes.clear();
    if (val) String(val).split(/\s+/).filter(Boolean).forEach((c) => this.classes.add(c));
  }

  get type() {
    return this.attrs.type || "";
  }

  set type(val) {
    this.attrs.type = String(val);
  }

  get placeholder() {
    return this.attrs.placeholder || "";
  }

  set placeholder(val) {
    this.attrs.placeholder = String(val);
  }

  _add(child, prepend = false) {
    if (!child) return child;
    if (typeof child === "string") {
      this.text += child;
      return child;
    }
    child.parentElement = this;
    if (prepend) this.children.unshift(child);
    else this.children.push(child);
    return child;
  }

  createEl(tag, o = {}) {
    const opts = typeof o === "string" ? { cls: o } : o || {};
    const e = createElementForTag(tag);
    this._add(e, Boolean(opts.prepend));
    if (opts.cls) {
      const list = Array.isArray(opts.cls) ? opts.cls : String(opts.cls).split(/\s+/);
      list.filter(Boolean).forEach((c) => e.classes.add(c));
    }
    if (opts.text != null) e.text = String(opts.text);
    if (opts.value != null) e.value = String(opts.value);
    if (opts.type != null) e.setAttribute("type", opts.type);
    if (opts.placeholder != null) e.setAttribute("placeholder", opts.placeholder);
    if (opts.href != null) e.setAttribute("href", opts.href);
    if (opts.title != null) e.setAttribute("title", opts.title);
    if (opts.attr) {
      for (const [k, v] of Object.entries(opts.attr)) {
        if (v !== undefined && v !== null) e.setAttribute(k, v);
      }
    }
    return e;
  }

  createDiv(o) {
    return this.createEl("div", typeof o === "string" ? { cls: o } : o || {});
  }

  createSpan(o) {
    return this.createEl("span", typeof o === "string" ? { cls: o } : o || {});
  }

  appendChild(c) {
    return this._add(c);
  }

  append(...cs) {
    cs.forEach((c) => this._add(c));
  }

  prepend(...cs) {
    for (let i = cs.length - 1; i >= 0; i--) this._add(cs[i], true);
  }

  removeChild(c) {
    const idx = this.children.indexOf(c);
    if (idx >= 0) {
      this.children.splice(idx, 1);
      c.parentElement = null;
    }
    return c;
  }

  remove() {
    if (this.parentElement) this.parentElement.removeChild(this);
  }

  setAttribute(k, v) {
    const val = String(v);
    this.attrs[k] = val;
    if (k === "class") this.className = val;
    else if (k === "disabled") this.disabled = val !== "false";
    else if (k === "open") this.open = val !== "false";
    else if (k.startsWith("data-")) {
      const camel = k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      this.dataset[camel] = val;
    }
  }

  setAttr(k, v) {
    if (v === null || v === undefined) this.removeAttribute(k);
    else this.setAttribute(k, v);
  }

  getAttribute(k) {
    if (k === "class") return this.className;
    if (k === "disabled") return this.disabled ? "" : undefined;
    if (k === "open") return this.open ? "" : undefined;
    return this.attrs[k];
  }

  hasAttribute(k) {
    return this.getAttribute(k) !== undefined;
  }

  removeAttribute(k) {
    delete this.attrs[k];
    if (k === "disabled") this.disabled = false;
    if (k === "open") this.open = false;
  }

  addClass(...cs) {
    for (const c of cs) {
      if (!c) continue;
      String(c).split(/\s+/).filter(Boolean).forEach((x) => this.classes.add(x));
    }
  }

  removeClass(...cs) {
    for (const c of cs) {
      if (!c) continue;
      String(c).split(/\s+/).filter(Boolean).forEach((x) => this.classes.delete(x));
    }
  }

  toggleClass(c, on) {
    if (on) this.addClass(c);
    else this.removeClass(c);
  }

  hasClass(c) {
    return this.classes.has(c);
  }

  setText(t) {
    this.children = [];
    this.text = t == null ? "" : String(t);
  }

  empty() {
    this.children = [];
    this.text = "";
  }

  show() {
    this.hidden = false;
    delete this.style.display;
  }

  hide() {
    this.hidden = true;
    this.style.display = "none";
  }

  focus() {
    this.focused = true;
    if (globalThis.document) globalThis.document.activeElement = this;
  }

  blur() {
    this.focused = false;
    if (globalThis.document && globalThis.document.activeElement === this) {
      globalThis.document.activeElement = null;
    }
  }

  scrollIntoView() {}

  setSelectionRange(start, end) {
    this.selectionStart = start;
    this.selectionEnd = end;
  }

  addEventListener(type, fn) {
    if (!this.listeners[type]) this.listeners[type] = [];
    this.listeners[type].push(fn);
  }

  removeEventListener(type, fn) {
    if (!this.listeners[type]) return;
    this.listeners[type] = this.listeners[type].filter((f) => f !== fn);
  }

  dispatchEvent(rawEvt) {
    const evt =
      typeof rawEvt === "string"
        ? { type: rawEvt }
        : Object.assign({}, rawEvt);
    evt.target = evt.target || this;
    evt.defaultPrevented = false;
    let stopped = false;
    evt.preventDefault = () => {
      evt.defaultPrevented = true;
    };
    evt.stopPropagation = () => {
      stopped = true;
    };
    let cur = this;
    while (cur) {
      evt.currentTarget = cur;
      const fns = (cur.listeners[evt.type] || []).slice();
      for (const fn of fns) fn.call(cur, evt);
      if (stopped || evt.bubbles === false) break;
      cur = cur.parentElement;
    }
    return !evt.defaultPrevented;
  }

  click(extra = {}) {
    if (this.disabled) return;
    if (this.tag === "label") {
      const innerInput = this.querySelector('input[type="checkbox"], input[type="radio"]');
      if (innerInput) {
        innerInput.click(extra);
        return;
      }
    }
    if (this.tag === "input" && this.type === "checkbox") {
      this.checked = !this.checked;
      this.dispatchEvent(Object.assign({ type: "click" }, extra));
      this.dispatchEvent(Object.assign({ type: "change" }, extra));
      return;
    }
    this.dispatchEvent(Object.assign({ type: "click" }, extra));
  }

  setInputValue(val) {
    this.value = String(val);
    this.dispatchEvent({ type: "input" });
    this.dispatchEvent({ type: "change" });
  }

  matches(selector) {
    return splitSelectorList(selector).some((s) => matchesCompound(this, s));
  }

  closest(selector) {
    let cur = this;
    while (cur) {
      if (cur.matches(selector)) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  all() {
    return [this, ...this.children.flatMap((c) => c.all())];
  }

  querySelectorAll(selector) {
    const descendants = this.all().slice(1);
    return descendants.filter((node) => node.matches(selector));
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  get textContent() {
    return this.text + this.children.map((c) => c.textContent).join(" ");
  }

  set textContent(v) {
    this.setText(v);
  }

  get innerText() {
    return this.textContent;
  }

  set innerText(v) {
    this.setText(v);
  }
}

class HTMLInputElement extends El {
  constructor() {
    super("input");
  }
}

class HTMLTextAreaElement extends El {
  constructor() {
    super("textarea");
  }
}

/* ---------- read-only virtual vault & Obsidian mock harness ---------- */

function walkVault(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkVault(abs));
    else out.push(abs);
  }
  return out;
}

const REAL_VAULT_ABS = walkVault(VAULT_DIR);

function parseFrontmatterAndHeadings(text) {
  const fmMatch = text.match(/^---\n([\s\S]*?)\n---/);
  const fm = {};
  if (fmMatch) {
    for (const line of fmMatch[1].split("\n")) {
      const kv = line.match(/^(\w+):\s*"?([^"]*)"?$/);
      if (kv) fm[kv[1]] = kv[2];
    }
  }
  const headings = [...text.matchAll(/^(#{1,6})\s+(.+)$/gm)].map((h) => ({
    level: h[1].length,
    heading: h[2].trim(),
  }));
  return { frontmatter: fm, headings };
}

function createHarness(options = {}) {
  const { savedData = null, hideFiles = new Set() } = options;

  // Controllable fake timers (never keep Node event loop alive)
  let nextTimerId = 1;
  const pendingTimeouts = new Map();
  const activeIntervals = new Map();
  const docListeners = {};
  const body = new El("body");

  globalThis.HTMLElement = El;
  globalThis.HTMLInputElement = HTMLInputElement;
  globalThis.HTMLTextAreaElement = HTMLTextAreaElement;
  globalThis.window = {
    setTimeout(fn, ms = 0) {
      const id = nextTimerId++;
      pendingTimeouts.set(id, { id, fn, ms });
      return id;
    },
    clearTimeout(id) {
      pendingTimeouts.delete(id);
    },
    setInterval(fn, ms = 0) {
      const id = nextTimerId++;
      activeIntervals.set(id, { id, fn, ms });
      return id;
    },
    clearInterval(id) {
      activeIntervals.delete(id);
    },
  };
  globalThis.document = {
    body,
    activeElement: null,
    createElement: (t) => createElementForTag(t),
    createElementNS: (_ns, t) => new El(t),
    querySelectorAll: (sel) => body.querySelectorAll(sel),
    querySelector: (sel) => body.querySelector(sel),
    addEventListener(type, fn) {
      if (!docListeners[type]) docListeners[type] = [];
      docListeners[type].push(fn);
    },
    removeEventListener(type, fn) {
      if (!docListeners[type]) return;
      docListeners[type] = docListeners[type].filter((f) => f !== fn);
    },
  };
  globalThis.createDiv = (o) => new El("div").createDiv(o);
  globalThis.createSpan = (o) => new El("span").createSpan(o);
  globalThis.createEl = (tag, o) => new El("div").createEl(tag, o);

  // Obsidian mock classes
  class Component {
    constructor() {
      this._children = [];
      this._unloaded = false;
    }
    load() {
      this._unloaded = false;
    }
    unload() {
      this._unloaded = true;
      for (const c of this._children) c.unload();
    }
    addChild(c) {
      this._children.push(c);
      return c;
    }
    removeChild(c) {
      this._children = this._children.filter((x) => x !== c);
      if (c && c.unload) c.unload();
    }
    registerInterval(id) {
      return id;
    }
    registerEvent(ref) {
      return ref;
    }
    register(fn) {
      return fn;
    }
  }

  class ItemView extends Component {
    constructor(leaf) {
      super();
      this.leaf = leaf;
      this.app = leaf.app;
      this.contentEl = new El("div");
      this.containerEl = new El("div");
      this.containerEl.appendChild(this.contentEl);
    }
  }

  const openedModals = [];
  class Modal {
    constructor(app) {
      this.app = app;
      this.modalEl = new El("div");
      this.contentEl = new El("div");
      this.modalEl.appendChild(this.contentEl);
      this.scope = { register() {} };
    }
    open() {
      openedModals.push(this);
      this.isOpen = true;
      return this.onOpen();
    }
    close() {
      this.isOpen = false;
      return this.onClose();
    }
    onOpen() {}
    onClose() {}
  }

  class TAbstractFile {}
  class TFile extends TAbstractFile {}
  class TFolder extends TAbstractFile {}

  const notices = [];
  class Notice {
    constructor(message, timeout) {
      this.message = String(message);
      this.timeout = timeout;
      notices.push({ message: this.message, timeout });
    }
  }

  const savedSnapshots = [];
  const commands = new Map();
  const views = new Map();
  const postProcessors = [];
  const statusBarItems = [];

  class Plugin extends Component {
    constructor(app, manifest = {}) {
      super();
      this.app = app;
      this.manifest = manifest;
    }
    async loadData() {
      return savedData ? structuredClone(savedData) : null;
    }
    async saveData(data) {
      savedSnapshots.push(structuredClone(data));
    }
    addRibbonIcon() {
      return new El("div");
    }
    addSettingTab(tab) {
      this._settingTab = tab;
    }
    registerView(type, creator) {
      views.set(type, creator);
    }
    addCommand(cmd) {
      commands.set(cmd.id, cmd);
      return cmd;
    }
    registerMarkdownPostProcessor(fn) {
      postProcessors.push(fn);
      return fn;
    }
    addStatusBarItem() {
      const el = new El("div");
      statusBarItems.push(el);
      return el;
    }
  }

  class PluginSettingTab {
    constructor(app, plugin) {
      this.app = app;
      this.plugin = plugin;
      this.containerEl = new El("div");
    }
  }

  class Setting {
    constructor(containerEl) {
      this.containerEl = containerEl;
    }
    setName() {
      return this;
    }
    setDesc() {
      return this;
    }
    setHeading() {
      return this;
    }
    addText(cb) {
      const ctrl = {
        inputEl: createElementForTag("input"),
        setValue() {
          return this;
        },
        setPlaceholder() {
          return this;
        },
        onChange() {
          return this;
        },
      };
      cb(ctrl);
      return this;
    }
    addToggle(cb) {
      const ctrl = {
        setValue() {
          return this;
        },
        onChange() {
          return this;
        },
      };
      cb(ctrl);
      return this;
    }
    addDropdown(cb) {
      const ctrl = {
        addOption() {
          return this;
        },
        setValue() {
          return this;
        },
        onChange() {
          return this;
        },
      };
      cb(ctrl);
      return this;
    }
    addButton(cb) {
      const ctrl = {
        buttonEl: new El("button"),
        setButtonText() {
          return this;
        },
        setWarning() {
          return this;
        },
        setCta() {
          return this;
        },
        onClick() {
          return this;
        },
      };
      cb(ctrl);
      return this;
    }
  }

  const renderedMarkdown = [];
  const MarkdownRenderer = {
    async render(_app, md, el) {
      const text = String(md || "");
      renderedMarkdown.push(text);
      el.setText(text);
      // Create clickable internal-link anchors for [[...]] wikilinks
      for (const match of text.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) {
        const a = el.createEl("a", {
          cls: "internal-link",
          text: match[2] || match[1],
          attr: { "data-href": match[1], href: "#" },
        });
        a.dataset.href = match[1];
      }
    },
    async renderMarkdown(md, el, _sourcePath, _component) {
      return MarkdownRenderer.render(null, md, el);
    },
  };

  // Virtual filesystem overlaid on read-only real vault
  const realFiles = [];
  const realFileMap = new Map();
  for (const abs of REAL_VAULT_ABS) {
    const rel = normalizeVaultPath(path.relative(VAULT_DIR, abs));
    if (hideFiles.has(rel) || hideFiles.has(path.basename(rel))) continue;
    const ext = path.extname(rel).slice(1);
    const f = Object.assign(new TFile(), {
      path: rel,
      extension: ext,
      name: path.basename(rel),
      basename: path.basename(rel, ext ? "." + ext : ""),
      parent: { name: path.basename(path.dirname(rel)), path: normalizeVaultPath(path.dirname(rel)) },
    });
    realFiles.push(f);
    realFileMap.set(rel, f);
  }

  const virtualFolders = new Set();
  const virtualFiles = new Map(); // relPath -> string | Uint8Array
  const virtualTFiles = new Map(); // relPath -> TFile

  function assertWritablePath(rawPath) {
    const norm = normalizeVaultPath(rawPath);
    if (!norm || norm === "wiki" || norm.startsWith("wiki/")) {
      throw new assert.AssertionError({
        message: `Forbidden write inside wiki/: "${rawPath}"`,
      });
    }
    return norm;
  }

  function makeVirtualTFile(normPath) {
    const ext = path.extname(normPath).slice(1);
    const parentPath = normalizeVaultPath(path.dirname(normPath));
    const tf = Object.assign(new TFile(), {
      path: normPath,
      extension: ext,
      name: path.basename(normPath),
      basename: path.basename(normPath, ext ? "." + ext : ""),
      parent: { name: path.basename(parentPath), path: parentPath === "." ? "" : parentPath },
    });
    virtualTFiles.set(normPath, tf);
    return tf;
  }

  function allFiles() {
    const map = new Map(realFileMap);
    for (const [p, tf] of virtualTFiles.entries()) map.set(p, tf);
    return [...map.values()];
  }

  const fileCacheMap = new Map();
  function readFileTextSync(f) {
    if (!f) return "";
    if (virtualFiles.has(f.path)) {
      const v = virtualFiles.get(f.path);
      return typeof v === "string" ? v : Buffer.from(v).toString("utf8");
    }
    return fs.readFileSync(path.join(VAULT_DIR, f.path), "utf8");
  }

  function getFileCache(f) {
    if (!f) return null;
    if (!virtualFiles.has(f.path) && fileCacheMap.has(f.path)) return fileCacheMap.get(f.path);
    const parsed = parseFrontmatterAndHeadings(readFileTextSync(f));
    if (!virtualFiles.has(f.path)) fileCacheMap.set(f.path, parsed);
    return parsed;
  }

  const vaultEvents = {};
  const workspaceEvents = {};
  const openedLinks = [];
  let activeFile = null;
  let layoutReadyCallbacks = [];
  const homeLeaves = [];
  const studioLeaves = [];
  const chatLeaves = [];
  const readerLeaves = [];

  const vault = {
    getMarkdownFiles: () => allFiles().filter((f) => f.extension === "md"),
    getFiles: () => allFiles(),
    cachedRead: async (f) => readFileTextSync(f),
    read: async (f) => readFileTextSync(f),
    getAbstractFileByPath(p) {
      const norm = normalizeVaultPath(p);
      if (virtualTFiles.has(norm)) return virtualTFiles.get(norm);
      if (realFileMap.has(norm)) return realFileMap.get(norm);
      if (virtualFolders.has(norm)) {
        return Object.assign(new TFolder(), { path: norm, name: path.basename(norm) });
      }
      const abs = path.join(VAULT_DIR, norm);
      if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) {
        return Object.assign(new TFolder(), { path: norm, name: path.basename(norm) });
      }
      return null;
    },
    getResourcePath: (f) => "app://" + f.path,
    async createFolder(p) {
      const norm = assertWritablePath(p);
      const parts = norm.split("/");
      let acc = "";
      for (const part of parts) {
        acc = acc ? `${acc}/${part}` : part;
        virtualFolders.add(acc);
      }
      return Object.assign(new TFolder(), { path: norm, name: path.basename(norm) });
    },
    async create(p, data) {
      const norm = assertWritablePath(p);
      const dir = normalizeVaultPath(path.dirname(norm));
      if (dir && dir !== ".") await vault.createFolder(dir);
      virtualFiles.set(norm, String(data));
      return makeVirtualTFile(norm);
    },
    async createBinary(p, buf) {
      const norm = assertWritablePath(p);
      const dir = normalizeVaultPath(path.dirname(norm));
      if (dir && dir !== ".") await vault.createFolder(dir);
      const bytes = buf instanceof Uint8Array ? new Uint8Array(buf) : new Uint8Array(buf);
      virtualFiles.set(norm, bytes);
      return makeVirtualTFile(norm);
    },
    async modify(file, data) {
      const norm = assertWritablePath(typeof file === "string" ? file : file.path);
      virtualFiles.set(norm, String(data));
      if (!virtualTFiles.has(norm)) makeVirtualTFile(norm);
    },
    async append(file, data) {
      const norm = assertWritablePath(typeof file === "string" ? file : file.path);
      const cur = virtualFiles.has(norm) ? String(virtualFiles.get(norm)) : "";
      virtualFiles.set(norm, cur + String(data));
      if (!virtualTFiles.has(norm)) makeVirtualTFile(norm);
    },
    async process(file, fn) {
      const norm = assertWritablePath(typeof file === "string" ? file : file.path);
      const cur = virtualFiles.has(norm)
        ? String(virtualFiles.get(norm))
        : realFileMap.has(norm)
          ? readFileTextSync(realFileMap.get(norm))
          : "";
      const next = fn(cur);
      virtualFiles.set(norm, String(next));
      if (!virtualTFiles.has(norm)) makeVirtualTFile(norm);
      return next;
    },
    async delete(file) {
      assertWritablePath(typeof file === "string" ? file : file.path);
    },
    async trash(file) {
      assertWritablePath(typeof file === "string" ? file : file.path);
    },
    async rename(file, newPath) {
      assertWritablePath(typeof file === "string" ? file : file.path);
      assertWritablePath(newPath);
    },
    adapter: {
      getBasePath: () => VAULT_DIR,
      async exists(p) {
        const norm = normalizeVaultPath(p);
        return (
          virtualFiles.has(norm) ||
          virtualFolders.has(norm) ||
          realFileMap.has(norm) ||
          fs.existsSync(path.join(VAULT_DIR, norm))
        );
      },
      async read(p) {
        const norm = normalizeVaultPath(p);
        if (virtualFiles.has(norm)) return String(virtualFiles.get(norm));
        return fs.readFileSync(path.join(VAULT_DIR, norm), "utf8");
      },
      async write(p, data) {
        const norm = assertWritablePath(p);
        virtualFiles.set(norm, String(data));
        makeVirtualTFile(norm);
      },
      async mkdir(p) {
        await vault.createFolder(p);
      },
    },
    on(event, cb) {
      if (!vaultEvents[event]) vaultEvents[event] = [];
      vaultEvents[event].push(cb);
      return { event, cb };
    },
    off() {},
  };

  const rootSplit = { id: "root" };
  const workspace = {
    rootSplit,
    on(event, cb) {
      if (!workspaceEvents[event]) workspaceEvents[event] = [];
      workspaceEvents[event].push(cb);
      return { event, cb };
    },
    off() {},
    onLayoutReady(cb) {
      layoutReadyCallbacks.push(cb);
    },
    getLeavesOfType(type) {
      if (type === "qed-home") return homeLeaves;
      if (type === "qed-studio") return studioLeaves;
      if (type === "qed-chat") return chatLeaves;
      if (type === "qed-reader") return readerLeaves;
      return [];
    },
    getActiveFile: () => activeFile,
    getLeaf() {
      return {
        app,
        pinned: false,
        getRoot: () => rootSplit,
        async setViewState(st) {
          this.viewState = st;
        },
      };
    },
    revealLeaf() {},
    setActiveLeaf() {},
    async openLinkText(linktext, sourcePath, newLeaf) {
      openedLinks.push({ linktext, sourcePath, newLeaf });
    },
  };

  const metadataCache = {
    getFileCache,
    getCache: (p) => {
      const f = vault.getAbstractFileByPath(p);
      return f instanceof TFile ? getFileCache(f) : null;
    },
    getFirstLinkpathDest(linkpath) {
      const clean = String(linkpath || "").replace(/\.md$/i, "");
      return (
        allFiles().find((f) => f.basename === clean || f.path === linkpath || f.path === `${clean}.md`) ||
        null
      );
    },
    on() {
      return {};
    },
  };

  const app = {
    vault,
    metadataCache,
    workspace,
    setting: {
      opened: false,
      tabId: null,
      open() {
        this.opened = true;
      },
      openTabById(id) {
        this.tabId = id;
      },
    },
  };

  const obsidianMock = {
    Component,
    ItemView,
    MarkdownRenderer,
    Modal,
    Notice,
    Platform: { isDesktopApp: true, isMobile: false },
    Plugin,
    PluginSettingTab,
    Setting,
    TAbstractFile,
    TFile,
    TFolder,
    normalizePath: normalizeVaultPath,
    setIcon(el, name) {
      el.dataset.icon = name;
    },
  };

  // Load CommonJS plugin module with injected mocked "obsidian"
  const src = fs.readFileSync(MAIN_JS_PATH, "utf8");
  const mod = { exports: {} };
  const localRequire = createRequire(MAIN_JS_PATH);
  const customRequire = (name) => (name === "obsidian" ? obsidianMock : localRequire(name));
  const runner = new Function("require", "module", "exports", "__filename", "__dirname", src);
  runner(customRequire, mod, mod.exports, MAIN_JS_PATH, path.dirname(MAIN_JS_PATH));

  const PluginClass = mod.exports;
  const plugin = new PluginClass(app, { id: "qed-home", name: "Q.E.D. Home" });

  return {
    app,
    PluginClass,
    plugin,
    obsidianMock,
    virtualFiles,
    virtualFolders,
    virtualTFiles,
    notices,
    savedSnapshots,
    commands,
    views,
    postProcessors,
    statusBarItems,
    openedModals,
    openedLinks,
    renderedMarkdown,
    pendingTimeouts,
    activeIntervals,
    setActiveFile(f) {
      activeFile = f;
    },
    runLayoutReady() {
      for (const cb of layoutReadyCallbacks) cb();
      layoutReadyCallbacks = [];
    },
    getFile(basename) {
      return metadataCache.getFirstLinkpathDest(basename);
    },
    triggerWorkspace(event, ...args) {
      for (const cb of workspaceEvents[event] || []) cb(...args);
    },
    triggerVault(event, ...args) {
      for (const cb of vaultEvents[event] || []) cb(...args);
    },
    createStudioView() {
      const leaf = { app, pinned: false, getRoot: () => rootSplit };
      const view = new PluginClass.QedStudioView(leaf, plugin);
      leaf.view = view;
      studioLeaves.push(leaf);
      return view;
    },
    createHomeView() {
      const leaf = { app, pinned: false, getRoot: () => rootSplit };
      const view = new PluginClass.QedHomeView(leaf, plugin);
      leaf.view = view;
      homeLeaves.push(leaf);
      return view;
    },
    createChatView() {
      const leaf = { app, pinned: false, getRoot: () => rootSplit };
      const view = new PluginClass.QedChatView(leaf, plugin);
      leaf.view = view;
      chatLeaves.push(leaf);
      return view;
    },
    createReaderView() {
      const leaf = { app, pinned: false, getRoot: () => rootSplit };
      const view = new PluginClass.QedReaderView(leaf, plugin);
      leaf.view = view;
      readerLeaves.push(leaf);
      return view;
    },
  };
}

/* ---------- fake Claude Code process for the Math-Brain chat ---------- */

function fakeClaude(script) {
  const calls = [];
  const probes = [];
  const fake = { calls, probes, loggedIn: true, version: "2.1.293 (Claude Code)" };
  const spawn = (file, args, opts) => {
    const child = new EventEmitter();
    const isVersion = Array.isArray(args) && args.includes("--version");
    const isAuth = Array.isArray(args) && args[0] === "auth" && args[1] === "status";
    if (isVersion || isAuth) {
      child.stdout = new EventEmitter();
      child.stderr = new EventEmitter();
      child.kill = () => {};
      probes.push({ args });
      setImmediate(() => {
        child.stdout.emit("data", isVersion ? fake.version + "\n" : JSON.stringify({ loggedIn: fake.loggedIn, authMethod: fake.loggedIn ? "claude.ai" : "" }) + "\n");
        child.emit("close", 0);
      });
      return child;
    }
    child.stdout = new EventEmitter();
    child.stderr = new EventEmitter();
    child.stdin = {
      ended: null,
      end(data) {
        this.ended = String(data);
      },
    };
    child.killed = false;
    child.kill = () => {
      child.killed = true;
      setImmediate(() => child.emit("close", null));
    };
    calls.push({ file, args, opts, child });
    setImmediate(() => {
      const step = script(calls.length, child) || {};
      if (step.spawnError) {
        child.emit("error", Object.assign(new Error(step.spawnError), { code: step.spawnError }));
        return;
      }
      for (const ev of step.events || []) child.stdout.emit("data", JSON.stringify(ev) + "\n");
      if (step.stderr) child.stderr.emit("data", step.stderr);
      child.emit("close", step.code == null ? 0 : step.code);
    });
    return child;
  };
  fake.spawn = spawn;
  return fake;
}

function streamedAnswer(sessionId, text) {
  const words = text.split(/(?<= )/);
  return [
    { type: "system", subtype: "init", session_id: sessionId },
    { type: "stream_event", event: { type: "content_block_start", content_block: { type: "text" } } },
    ...words.map((w) => ({ type: "stream_event", event: { type: "content_block_delta", delta: { type: "text_delta", text: w } } })),
    { type: "assistant", message: { content: [{ type: "text", text }] } },
    { type: "result", subtype: "success", is_error: false, result: text, session_id: sessionId, total_cost_usd: 0.0123, duration_ms: 1500 },
  ];
}

async function settleChat(view, limit = 60) {
  for (let i = 0; i < limit && view.busy; i++) await flushMicrotasks();
  return !view.busy;
}

/* ========================================================================
 * 1. Contract exports, commands, view types, rubrics & source hygiene
 * ======================================================================== */

describe("Contract exports, commands, rubrics & hygiene", () => {
  test("main.js exposes all required static exports on QedHomePlugin", () => {
    const { PluginClass } = createHarness();
    for (const key of REQUIRED_EXPORTS) {
      assert.ok(
        PluginClass[key] !== undefined,
        `Missing required static export QedHomePlugin.${key}`
      );
    }
  });

  test("onload registers all three views and all 14 commands (12 preserved + 2 chat)", async () => {
    const h = createHarness();
    await h.plugin.onload();

    assert.ok(h.views.has("qed-home"), "View qed-home must be registered");
    assert.ok(h.views.has("qed-studio"), "View qed-studio must be registered");
    assert.ok(h.views.has("qed-chat"), "View qed-chat must be registered");

    const requiredCommands = [
      "ask-brain",
      "ask-brain-note",
      "open-home",
      "quiz-me",
      "quiz-me-module",
      "track-lecture",
      "toggle-mastered",
      "practice-final",
      "official-practice-final",
      "stop-timer",
      "open-proof-studio",
      "start-30m-sprint",
      "start-due-reviews",
      "open-micro-drills",
    ];
    for (const id of requiredCommands) {
      assert.ok(h.commands.has(id), `Command "${id}" must be registered`);
    }
  });

  test("RUBRICS defines all 7 atomic rubrics with exact A2 provenance values", () => {
    const { PluginClass } = createHarness();
    const { RUBRICS } = PluginClass;
    assert.ok(RUBRICS && typeof RUBRICS === "object", "RUBRICS must be exported");

    const expectedProvenance = {
      "contradiction-graph": "course",
      induction: "course",
      "non-induction-proof": "course",
      recurrence: "course",
      "pumping-lemma": "brain",
      "dfa-regular": "brain",
      "algo-counting": "brain",
    };

    for (const [id, prov] of Object.entries(expectedProvenance)) {
      const rubric = RUBRICS[id];
      assert.ok(rubric, `RUBRICS["${id}"] must exist`);
      assert.equal(
        rubric.provenance,
        prov,
        `RUBRICS["${id}"].provenance must be "${prov}" (Amendment A2)`
      );
      assert.ok(Array.isArray(rubric.buckets) && rubric.buckets.length >= 2, `RUBRICS["${id}"].buckets must be populated`);
      const totalPts = rubric.buckets.reduce(
        (sum, b) => sum + b.items.reduce((s, item) => s + Number(item.pts ?? item.points ?? 0), 0),
        0
      );
      assert.equal(totalPts, 20, `RUBRICS["${id}"] base points must sum to 20`);
    }
  });

  test("DEFAULT_DATA honors Amendment A1 (class sitting default, settingsVersion 4) and plugin sources contain no personal schedule or local paths", async () => {
    const h = createHarness({ savedData: null });
    await h.plugin.loadState();

    assert.equal(h.plugin.data.settingsVersion, 4);
    assert.deepEqual(h.plugin.data.chat, { sessionId: null, startedAt: null, messages: [] });
    assert.equal(h.plugin.data.settings.chat.command, "claude");
    assert.equal(h.plugin.data.settings.examAt, "2026-12-15T16:15");
    assert.equal(h.plugin.data.settings.practiceMinutes, 150);
    assert.equal(h.plugin.data.settings.homeMode, "final");
    assert.equal(h.plugin.data.settings.workFolder, "my-work");

    const mainSrc = fs.readFileSync(MAIN_JS_PATH, "utf8");
    const cssSrc = fs.readFileSync(STYLES_CSS_PATH, "utf8");
    for (const [name, src] of [
      ["main.js", mainSrc],
      ["styles.css", cssSrc],
    ]) {
      assert.ok(!src.includes("/" + "Users/"), `${name} must not contain local home directory paths`);
      assert.ok(!src.includes("2026-12-2" + "2"), `${name} must not ship personal exam date`);
      assert.ok(!src.includes("Dec " + "22"), `${name} must not ship personal exam date`);
      assert.ok(!src.includes("Hendrix's " + "office"), `${name} must not ship personal exam location`);
    }
  });

  test("virtual vault blocks any write inside wiki/", async () => {
    const h = createHarness();
    await assert.rejects(
      async () => h.app.vault.create("wiki/exams/illegal.md", "nope"),
      /Forbidden write inside wiki/
    );
    await assert.rejects(
      async () => h.app.vault.modify("wiki/index.md", "nope"),
      /Forbidden write inside wiki/
    );
  });
});

/* ========================================================================
 * 2. Vault parsers & spoiler safety
 * ======================================================================== */

describe("Vault parsers & spoiler safety", () => {
  test("course.bankQuestions() parses all 87 questions with exact skill & offFinal splits", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const qs = await h.plugin.course.bankQuestions();

    assert.equal(qs.length, 87, "Exam Question Bank must have 87 questions (Q1-Q87)");

    const byId = new Map(qs.map((q) => [q.id, q]));
    for (let n = 1; n <= 87; n++) {
      const q = byId.get(`EQB-Q${n}`);
      assert.ok(q, `Missing bank question EQB-Q${n}`);
      assert.ok(q.prompt && q.prompt.trim().length > 0, `EQB-Q${n} prompt must be non-empty`);
      assert.ok(q.solution && q.solution.trim().length > 0, `EQB-Q${n} solution must be non-empty`);
      assert.equal(q.provenance, "unofficial", `EQB-Q${n} must be badged unofficial`);
    }

    const finalScope = qs.filter((q) => q.skill >= 1 && q.skill <= 7 && !q.offFinal);
    assert.equal(finalScope.length, 38, "Final-scope bank questions must total 38 (Q45-Q78, Q84-Q87)");

    for (const [skillStr, nums] of Object.entries(EXPECTED_SKILL_BANK_MAP)) {
      const skill = Number(skillStr);
      for (const n of nums) {
        const q = byId.get(`EQB-Q${n}`);
        assert.equal(q.skill, skill, `EQB-Q${n} must map to Skill ${skill}`);
        assert.equal(Boolean(q.offFinal), false, `EQB-Q${n} must not be offFinal`);
      }
    }

    const offFinal = qs.filter((q) => q.offFinal);
    assert.deepEqual(
      offFinal.map((q) => q.id).sort(),
      ["EQB-Q79", "EQB-Q80", "EQB-Q81", "EQB-Q82", "EQB-Q83"],
      "Exactly Q79-Q83 must be flagged offFinal"
    );

    // Pre-midterm Q1-Q44
    for (let n = 1; n <= 44; n++) {
      const q = byId.get(`EQB-Q${n}`);
      assert.equal(q.skill, 0, `EQB-Q${n} should have skill 0`);
      assert.equal(Boolean(q.offFinal), false, `EQB-Q${n} should not be offFinal`);
    }

    // Spot-check default rubric assignments
    assert.equal(byId.get("EQB-Q73").rubricId || byId.get("EQB-Q73").rubric, "dfa-regular");
    assert.equal(byId.get("EQB-Q76").rubricId || byId.get("EQB-Q76").rubric, "pumping-lemma");
    assert.equal(byId.get("EQB-Q53").rubricId || byId.get("EQB-Q53").rubric, "algo-counting");
    assert.equal(byId.get("EQB-Q66").rubricId || byId.get("EQB-Q66").rubric, "recurrence");
    assert.equal(byId.get("EQB-Q84").rubricId || byId.get("EQB-Q84").rubric, "contradiction-graph");
    assert.equal(byId.get("EQB-Q86").rubricId || byId.get("EQB-Q86").rubric, "algo-counting");
  });

  test("course.microDrills() parses 15 drills covering Skills 1-7 with valid rubrics and degrades cleanly if absent", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const drills = await h.plugin.course.microDrills();
    const { RUBRICS } = h.PluginClass;

    assert.equal(drills.length, 15, "Final Exam Micro-Drills must contain 15 drills (D1-D15)");
    const coveredSkills = new Set();
    for (let i = 1; i <= 15; i++) {
      const d = drills.find((x) => x.id === `MD-D${i}`);
      assert.ok(d, `Missing micro-drill MD-D${i}`);
      assert.ok(d.prompt && d.prompt.trim().length > 0, `MD-D${i} prompt must be non-empty`);
      assert.ok(d.skeleton && d.skeleton.trim().length > 0, `MD-D${i} skeleton must be non-empty`);
      assert.ok(d.solution && d.solution.trim().length > 0, `MD-D${i} solution must be non-empty`);
      assert.equal(d.provenance, "unofficial", `MD-D${i} must be unofficial`);
      const rubricId = d.rubric || d.rubricId;
      assert.ok(RUBRICS[rubricId], `MD-D${i} rubric "${rubricId}" must exist in RUBRICS`);
      coveredSkills.add(d.skill);
    }

    for (let s = 1; s <= 7; s++) {
      assert.ok(coveredSkills.has(s), `Micro-drills must cover Skill ${s}`);
    }

    // Graceful fallback when Final Exam Micro-Drills.md is missing
    const hMissing = createHarness({ hideFiles: new Set(["Final Exam Micro-Drills.md"]) });
    await hMissing.plugin.onload();
    const emptyDrills = await hMissing.plugin.course.microDrills();
    assert.deepEqual(emptyDrills, [], "microDrills() must return [] when file is absent");
  });

  test("course.practicePaperQuestions('Practice Final Walkthrough') is official and strictly spoiler-free", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const qs = await h.plugin.course.practicePaperQuestions("Practice Final Walkthrough");

    assert.equal(qs.length, 5, "Official practice final must parse into 5 questions");
    const expected = [
      { id: "PF-Q1", skill: 7, rubric: "pumping-lemma" },
      { id: "PF-Q2", skill: 4, rubric: "algo-counting" },
      { id: "PF-Q3", skill: 6, rubric: "recurrence" },
      { id: "PF-Q4", skill: 2, rubric: "contradiction-graph" },
      { id: "PF-Q5", skill: 1, rubric: "non-induction-proof" },
    ];

    for (let i = 0; i < 5; i++) {
      const q = qs[i];
      assert.equal(q.id, expected[i].id);
      assert.equal(q.skill, expected[i].skill);
      assert.equal(q.rubricId || q.rubric, expected[i].rubric);
      assert.equal(q.provenance, "official");
      assert.equal(q.maxScore, 20);
      assert.ok(q.prompt && q.prompt.trim().length > 0, `${q.id} prompt must be non-empty`);
      assert.ok(q.solution && q.solution.trim().length > 0, `${q.id} solution must be non-empty`);
      for (const spoiler of FORBIDDEN_PF_SPOILERS) {
        assert.ok(
          !q.prompt.includes(spoiler),
          `Spoiler "${spoiler}" leaked into ${q.id} prompt`
        );
      }
    }

    // Raw markdown check on Practice Final Walkthrough.md (WP-CONTENT spoiler folding)
    const rawWalkthrough = fs.readFileSync(
      path.join(VAULT_DIR, "wiki", "exams", "Practice Final Walkthrough.md"),
      "utf8"
    );
    const nonCalloutLines = rawWalkthrough
      .split("\n")
      .filter((line) => !line.trimStart().startsWith(">"));
    for (const line of nonCalloutLines) {
      assert.ok(
        !/^\*\*Solution/i.test(line.trim()),
        `Unfolded solution found in Practice Final Walkthrough.md: ${line}`
      );
      assert.ok(
        !line.includes("PF-practice-final-mst.svg"),
        "PF-practice-final-mst.svg must be folded inside a callout in Practice Final Walkthrough.md"
      );
    }
  });

  test("course.practicePaperQuestions('Practice Final Exam') parses 5 unofficial mock questions keeping Q2 graph SVG", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const qs = await h.plugin.course.practicePaperQuestions("Practice Final Exam");

    assert.equal(qs.length, 5);
    const ids = qs.map((q) => q.id);
    assert.deepEqual(ids, ["MOCK-Q1", "MOCK-Q2", "MOCK-Q3", "MOCK-Q4", "MOCK-Q5"]);
    for (const q of qs) {
      assert.equal(q.provenance, "unofficial");
      assert.equal(q.maxScore, 20);
      assert.ok(q.prompt && q.prompt.trim().length > 0);
      assert.ok(q.solution && q.solution.trim().length > 0);
    }
    assert.ok(
      qs[1].prompt.includes("PF-mock-final-graph.svg"),
      "MOCK-Q2 prompt must retain unsolved PF-mock-final-graph.svg"
    );
  });

  test("course.examTwins() parses 5 twins and course.finalScopeQuestions() excludes Q79-Q83, HW6/HW7, and un-sat Boss papers", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const walkthrough = h.getFile("Practice Final Walkthrough");
    assert.ok(walkthrough, "Practice Final Walkthrough file must exist");

    const twins = await h.plugin.course.examTwins(walkthrough);
    assert.equal(twins.length, 5);
    assert.deepEqual(
      twins.map((t) => t.id),
      ["PF-Q1-twin", "PF-Q2-twin", "PF-Q3-twin", "PF-Q4-twin", "PF-Q5-twin"]
    );
    assert.deepEqual(
      twins.map((t) => t.skill),
      [7, 4, 6, 2, 1]
    );
    for (const t of twins) {
      assert.equal(t.provenance, "unofficial");
      assert.equal(t.maxScore, 20);
      assert.ok(t.prompt && t.solution);
    }

    const pool = await h.plugin.course.finalScopeQuestions();
    assert.ok(pool.length >= 38, "finalScopeQuestions() should include final-scope bank questions");
    for (const q of pool) {
      assert.ok(!/^EQB-Q(79|80|81|82|83)$/.test(q.id), `Off-final ${q.id} leaked into finalScopeQuestions()`);
      assert.ok(!/HW[67]/i.test(String(q.id) + " " + String(q.sourcePath || "")), `HW6/HW7 leaked: ${q.id}`);
      assert.ok(!/^PF-Q[1-5]$/.test(q.id), `Un-sat official paper ${q.id} leaked into finalScopeQuestions()`);
      assert.ok(!/^MOCK-Q[1-5]$/.test(q.id), `Un-sat mock paper ${q.id} leaked into finalScopeQuestions()`);
    }
  });
});

/* ========================================================================
 * 3. Proof Studio commit-gate, rubrics, fading & WorkStore
 * ======================================================================== */

describe("Proof Studio commit-gate, rubrics, fading & WorkStore", () => {
  test("computeRubricScore computes exact Hendrix splits, structureFull, and proportional scaling", () => {
    const { PluginClass } = createHarness();
    const { computeRubricScore } = PluginClass;

    // contradiction-graph: 5 (negation 3, contradiction 2) / 10 (setup-objects 5, key-transfer 5) / 5 (onto 1, one-to-one 2, edge-pres 2)
    const cgFull = callRubricScore(
      computeRubricScore,
      "contradiction-graph",
      ["negation", "contradiction", "setup-objects", "key-transfer", "onto", "one-to-one", "edge-pres"],
      20
    );
    assert.equal(cgFull.score, 20);
    assert.equal(cgFull.structureFull, true);

    const cgNoStruct = callRubricScore(
      computeRubricScore,
      "contradiction-graph",
      ["negation", "setup-objects", "key-transfer"],
      20
    );
    assert.equal(cgNoStruct.score, 13);
    assert.equal(cgNoStruct.structureFull, false);

    // recurrence: 5 (signs 2, roots 3) / 10 (homog-terms 5, repeated 5) / 5 (poly-base 2, shift 3)
    const recStruct = callRubricScore(computeRubricScore, "recurrence", ["signs", "roots"], 20);
    assert.equal(recStruct.score, 5);
    assert.equal(recStruct.structureFull, true);
    const recMid = callRubricScore(
      computeRubricScore,
      "recurrence",
      ["signs", "roots", "homog-terms", "repeated"],
      20
    );
    assert.equal(recMid.score, 15);
    const recFull = callRubricScore(
      computeRubricScore,
      "recurrence",
      ["signs", "roots", "homog-terms", "repeated", "poly-base", "shift"],
      20
    );
    assert.equal(recFull.score, 20);

    // pumping-lemma: 6 (order 4, negated-end 2) / 7 (w-choice 4, split 3) / 7 (pump-dir 3, count-justify 4)
    const plStruct = callRubricScore(computeRubricScore, "pumping-lemma", ["order", "negated-end"], 20);
    assert.equal(plStruct.score, 6);
    assert.equal(plStruct.structureFull, true);
    const plFull = callRubricScore(
      computeRubricScore,
      "pumping-lemma",
      ["order", "negated-end", "w-choice", "split", "pump-dir", "count-justify"],
      20
    );
    assert.equal(plFull.score, 20);

    // induction scaled to targetMax = 25 (base 2, ih 2, close 1 | expose-ih 5, use-ih 5 | bound 2, details 3)
    const indFull25 = callRubricScore(
      computeRubricScore,
      "induction",
      ["base", "ih", "close", "expose-ih", "use-ih", "bound", "details"],
      25
    );
    assert.equal(indFull25.score, 25);
    assert.equal(indFull25.structureFull, true);

    const indPart25 = callRubricScore(
      computeRubricScore,
      "induction",
      ["base", "ih", "close", "expose-ih"],
      25
    );
    // 10 / 20 scaled to 25 -> 12.5 (or rounded 13)
    assert.ok(indPart25.score === 12.5 || indPart25.score === 13, `Expected ~12.5/13, got ${indPart25.score}`);
    assert.equal(indPart25.structureFull, true);
  });

  test("QedStudioView commit gate requires draft/scan/receipt + confidence, freezes lines on commit, and enforces A2 brain-rubric notice", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const qs = await h.plugin.course.practicePaperQuestions("Practice Final Walkthrough");
    const pfQ1 = qs[0]; // pumping-lemma (provenance: "brain")

    const view = h.createStudioView();
    await view.loadQuestion(pfQ1, { fade: "F3" });

    // Empty input + no confidence -> cannot commit
    assert.equal(view.canCommit(), false);

    // Select confidence only -> still cannot commit
    const confPills = view.contentEl.querySelectorAll(".qed-confidence-pill");
    assert.ok(confPills.length >= 3, "Studio must render 3 confidence pills");
    const solidPill = confPills.find((p) => /solid/i.test(p.textContent)) || confPills[2];
    solidPill.click();
    assert.equal(view.canCommit(), false, "Confidence without proof must not unlock commit");

    // Type >= 2 lines into blank editor -> canCommit() becomes true
    const editor = view.contentEl.querySelector(".qed-blank-editor");
    assert.ok(editor, "F3 mode must render .qed-blank-editor");
    editor.setInputValue(
      "Let p >= 1 be arbitrary.\nChoose w = 1^{p+2}(01)^p in L with |w| >= p.\nLet w = xyz with |xy| <= p and |y| >= 1.\nPump down i = 0 so xz is not in L."
    );
    assert.equal(view.canCommit(), true, "Typed proof + confidence must unlock commit");

    // Commit freezes committedLines and enters grade phase
    await view.commitAttempt();
    assert.ok(Array.isArray(view.committedLines) && view.committedLines.length >= 2);
    const snapshot = [...view.committedLines];
    assert.ok(view.contentEl.querySelector(".qed-grade-split"), "Commit must enter grade split view");
    assert.ok(view.contentEl.querySelectorAll(".qed-diff-line").length >= 2, "Frozen lines must render as .qed-diff-line");

    // Verify Amendment A2 notice appears for "brain" rubric ("pumping-lemma")
    const rubricPanel = view.contentEl.querySelector(".qed-rubric-panel");
    assert.ok(rubricPanel, "Grade view must render .qed-rubric-panel");
    assert.ok(
      rubricPanel.textContent.includes(
        "Brain-authored checklist. The official practice final gives this question 20 points without a published split."
      ),
      "Brain-authored rubric must display A2 notice"
    );

    // Editing original editor reference does not mutate committedLines
    editor.setInputValue("mutated after commit");
    assert.deepEqual(view.committedLines, snapshot, "committedLines must stay frozen after commit");

    // Grade guard: canSaveGrade() blocks until allEquivalent OR (firstDivergenceLine >= 1 + >= 5-char explanation)
    assert.equal(view.canSaveGrade(), false, "Cannot save grade before marking divergence or equivalence");

    const diffLines = view.contentEl.querySelectorAll(".qed-diff-line");
    diffLines[1].click(); // Select L2 as first diverging line
    const noteInput = view.contentEl.querySelector(".qed-divergence-note");
    assert.ok(noteInput, "Grade view must render .qed-divergence-note");
    noteInput.setInputValue("oops"); // 4 chars -> still blocked
    assert.equal(view.canSaveGrade(), false, "< 5-char divergence explanation must block save");

    noteInput.setInputValue("Forgot to justify why y lies in the leading 1s block");
    assert.equal(view.canSaveGrade(), true, "Divergence line + >=5-char explanation unlocks save");

    // Check only 2 rubric boxes (< 80%) while confidence === "solid" -> overconfident
    const checkboxes = rubricPanel.querySelectorAll('.qed-rubric-item input[type="checkbox"]');
    assert.ok(checkboxes.length >= 4, "Rubric must render item checkboxes");
    checkboxes[0].click();
    checkboxes[1].click();

    await view.saveGrade();

    // Verify virtual attempt markdown written under my-work/attempts/
    const attemptPaths = [...h.virtualFiles.keys()].filter((p) => p.startsWith("my-work/attempts/"));
    assert.equal(attemptPaths.length, 1, "saveGrade() must write one note under my-work/attempts/");
    const attemptMd = String(h.virtualFiles.get(attemptPaths[0]));
    assert.match(attemptMd, /^---\n[\s\S]*type:\s*"?proof-attempt"?/);
    assert.match(attemptMd, /question_id:\s*"?PF-Q1"?/);
    assert.match(attemptMd, /confidence:\s*"?solid"?/);
    assert.match(attemptMd, /first_divergence_line:\s*2/);
    assert.match(attemptMd, /\[\[Practice Final Walkthrough(?:#[^\]]+)?\]\]/, "Attempt note must link back via wikilink");

    // Verify state updates and overconfidence flag
    assert.ok(h.plugin.data.attempts["PF-Q1"], "data.attempts must record PF-Q1");
    assert.equal(h.plugin.data.attempts["PF-Q1"].overconfident, true, "Solid confidence + <80% score must flag overconfident");
    assert.equal(h.plugin.data.attemptLog.length, 1);
    assert.equal(h.plugin.data.attemptLog[0].overconfident, true);
    assert.ok(Object.values(h.plugin.data.activity).some((n) => n > 0), "Graded attempt must bump retrieval activity");

    // Also test Paper Mode commit via 3-line receipt AND via scan, plus course rubric has no A2 brain notice
    const pfQ4 = qs[3]; // contradiction-graph (provenance: "course")
    const paperView = h.createStudioView();
    await paperView.loadQuestion(pfQ4, { fade: "F3", mode: "paper" });
    // Toggle to paper mode if constructor/loadQuestion defaulted to typed
    const modeBtns = paperView.contentEl.querySelectorAll(".qed-studio-mode-toggle button, button.qed-studio-mode-toggle");
    const paperBtn = modeBtns.find((b) => /paper/i.test(b.textContent));
    if (paperBtn && !paperView.contentEl.querySelector(".qed-paper-panel")) {
      paperBtn.click();
    }
    assert.ok(paperView.contentEl.querySelector(".qed-paper-panel"), "Paper mode must render .qed-paper-panel");
    assert.equal(paperView.canCommit(), false);

    // Fill 3-line receipt + select confidence
    const receiptInputs = paperView.contentEl.querySelectorAll(".qed-receipt-input");
    assert.ok(receiptInputs.length >= 3, "Paper mode must render 3 .qed-receipt-input fields");
    receiptInputs[0].setInputValue("Proof by contradiction on implication");
    receiptInputs[1].setInputValue("Assume G acyclic, f: G->H iso, cycle c1..ck in H");
    receiptInputs[2].setInputValue("Preimages d1..dk form cycle in G, contradiction");
    const pConf = paperView.contentEl.querySelectorAll(".qed-confidence-pill")[1];
    pConf.click();
    assert.equal(paperView.canCommit(), true, "3-line paper receipt + confidence must unlock commit");

    await paperView.commitAttempt();
    const courseRubricPanel = paperView.contentEl.querySelector(".qed-rubric-panel");
    assert.ok(
      !courseRubricPanel.textContent.includes("Brain-authored checklist."),
      "Course-sourced rubric must not show the brain-authored checklist disclaimer"
    );

    // All-equivalent toggle unlocks canSaveGrade() without divergence note
    const allEquiv = paperView.contentEl.querySelector(".qed-all-equiv");
    assert.ok(allEquiv, "Grade view must render .qed-all-equiv");
    allEquiv.click();
    assert.equal(paperView.canSaveGrade(), true, "All-equivalent toggle must unlock saveGrade");
  });

  test("Paper scan commit gate works via saveScan + file/drop attachment", async () => {
    const h = createHarness();
    await h.plugin.onload();

    // Direct WorkStore.saveScan writes binary file to virtual my-work/scans/
    const store = h.plugin.workStore || new h.PluginClass.WorkStore(h.app, h.plugin);
    const pngBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
    const scanPath = await store.saveScan("EQB-Q48", pngBytes.buffer, "png");
    const resolvedPath = typeof scanPath === "string" ? scanPath : scanPath?.path;
    assert.ok(resolvedPath && resolvedPath.startsWith("my-work/scans/") && resolvedPath.endsWith(".png"));
    assert.ok(h.virtualFiles.has(resolvedPath), "Scan binary must exist in virtual vault");

    // In QedStudioView paper mode, attaching a scan + selecting confidence enables canCommit()
    const qs = await h.plugin.course.bankQuestions();
    const q48 = qs.find((q) => q.id === "EQB-Q48");
    const view = h.createStudioView();
    await view.loadQuestion(q48, { fade: "F3", mode: "paper" });
    const paperBtn = view.contentEl
      .querySelectorAll(".qed-studio-mode-toggle button, button.qed-studio-mode-toggle")
      .find((b) => /paper/i.test(b.textContent));
    if (paperBtn && !view.contentEl.querySelector(".qed-paper-panel")) paperBtn.click();

    const fileInput = view.contentEl.querySelector('.qed-paper-panel input[type="file"]');
    const dropzone = view.contentEl.querySelector(".qed-dropzone");
    const mockFile = {
      name: "proof.png",
      type: "image/png",
      async arrayBuffer() {
        return pngBytes.buffer;
      },
    };
    if (fileInput) {
      fileInput.files = [mockFile];
      fileInput.dispatchEvent({ type: "change" });
    } else if (dropzone) {
      dropzone.dispatchEvent({ type: "drop", dataTransfer: { files: [mockFile] } });
    }
    await flushMicrotasks();

    const confPill = view.contentEl.querySelectorAll(".qed-confidence-pill")[0];
    confPill.click();
    assert.equal(view.canCommit(), true, "Attached scan photo + confidence must unlock commit");
  });

  test("updateSkillFade advances F1 -> F2 -> F3 -> ready strictly per thresholds", async () => {
    const h = createHarness();
    await h.plugin.onload();

    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "F1");

    // F1 -> F2 requires >= 10 chars self-explanation
    h.plugin.updateSkillFade(2, { fade: "F1", f1SelfExplain: "too short" });
    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "F1");

    h.plugin.updateSkillFade(2, {
      fade: "F1",
      f1SelfExplain: "Assume G acyclic, G iso H, and H has a cycle; pull back via f^-1.",
    });
    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "F2");

    // F2 -> F3 requires score/maxScore >= 0.8 AND structureFull
    h.plugin.updateSkillFade(2, { fade: "F2", score: 15, maxScore: 20, structureFull: true });
    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "F2");

    h.plugin.updateSkillFade(2, { fade: "F2", score: 18, maxScore: 20, structureFull: false });
    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "F2");

    h.plugin.updateSkillFade(2, { fade: "F2", score: 16, maxScore: 20, structureFull: true });
    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "F3");

    // F3 -> ready requires score/maxScore >= 0.9 AND structureFull AND !usedHint
    h.plugin.updateSkillFade(2, { fade: "F3", score: 18, maxScore: 20, structureFull: true, usedHint: true });
    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "F3");

    h.plugin.updateSkillFade(2, { fade: "F3", score: 18, maxScore: 20, structureFull: true, usedHint: false });
    assert.equal(h.plugin.skillFade(2).fade ?? h.plugin.skillFade(2), "ready");
  });

  test("pinToNotesSheet writes once under matching ## Skill N heading without duplicating headings or entries", async () => {
    const h = createHarness();
    await h.plugin.onload();

    const patch1 = {
      skill: 4,
      trapId: "M6.5",
      questionId: "PF-Q2",
      text: "Check every Kruskal edge for a cycle, even early ones.",
    };
    await h.plugin.pinToNotesSheet(patch1);
    await h.plugin.pinToNotesSheet(patch1); // duplicate call

    const patchPath = "my-work/Notes Sheet Patches.md";
    assert.ok(h.virtualFiles.has(patchPath), "pinToNotesSheet must create my-work/Notes Sheet Patches.md");
    let md = String(h.virtualFiles.get(patchPath));
    assert.equal((md.match(/^##\s+Skill\s+4\b/gm) || []).length, 1, "Must have exactly one ## Skill 4 heading");
    assert.equal(
      md.split(patch1.text).length - 1,
      1,
      "Duplicate pin must not duplicate the patch line"
    );

    const patch2 = {
      skill: 4,
      trapId: "M6.5",
      questionId: "MD-D6",
      text: "Prim considers edges incident on ANY vertex in the current tree.",
    };
    await h.plugin.pinToNotesSheet(patch2);
    md = String(h.virtualFiles.get(patchPath));
    assert.equal((md.match(/^##\s+Skill\s+4\b/gm) || []).length, 1, "Appending under Skill 4 must not duplicate heading");
    assert.ok(md.includes(patch1.text) && md.includes(patch2.text));
  });
});

/* ========================================================================
 * 4. Blind 150-minute exam sitting & safe timer
 * ======================================================================== */

describe("Blind 150-minute exam sitting & safe timer", () => {
  test("loadExamSitting renders 5 blind tabs with zero spoilers, tracks per-question laps, and pensDown produces 0-100 report", async () => {
    const h = createHarness();
    await h.plugin.onload();

    const t0 = new Date("2026-12-12T10:00:00").getTime();
    const view = h.createStudioView();

    await withMockNowAsync(t0, async () => {
      await view.loadExamSitting("Practice Final Walkthrough");
    });

    const tabs = view.contentEl.querySelectorAll(".qed-sitting-tab");
    assert.equal(tabs.length, 5, "Blind sitting must render 5 .qed-sitting-tab buttons");

    // Zero solution spoilers visible across all 5 tabs before pensDown()
    for (let i = 0; i < 5; i++) {
      await withMockNowAsync(t0 + i * 30_000, async () => {
        const currentTabs = view.contentEl.querySelectorAll(".qed-sitting-tab");
        currentTabs[i].click();
        await flushMicrotasks();
      });
      const visibleText = view.contentEl.textContent;
      for (const spoiler of FORBIDDEN_PF_SPOILERS) {
        assert.ok(
          !visibleText.includes(spoiler),
          `Blind sitting Q${i + 1} leaked spoiler "${spoiler}" before Pens Down`
        );
      }
      // Write a brief draft for each question
      const editor = view.contentEl.querySelector(".qed-blank-editor");
      if (editor) editor.setInputValue(`Draft line 1 for Q${i + 1}\nDraft line 2 for Q${i + 1}`);
    }

    // Advance 90s on Q5 then call pensDown()
    await withMockNowAsync(t0 + 210_000, async () => {
      await view.pensDown();
    });

    // Verify lap times were recorded on sitting state
    const sitting = view.sitting || h.plugin.data.activeSitting;
    assert.ok(sitting, "Sitting state must exist during grading");
    const elapsedList = (sitting.entries || sitting.questions || sitting.laps || []).map(
      (q) => Number(q.elapsedSec ?? q.elapsedMs ?? 0)
    );
    assert.ok(
      elapsedList.some((v) => v > 0),
      "Lap switching must accumulate non-zero per-question elapsed time"
    );

    // Grade Q1 -> Q5 sequentially to produce the 0-100 exam report
    for (let i = 0; i < 5; i++) {
      const checkboxes = view.contentEl.querySelectorAll('.qed-rubric-item input[type="checkbox"]');
      if (checkboxes.length) checkboxes[0].click();
      const allEquiv = view.contentEl.querySelector(".qed-all-equiv");
      if (allEquiv) allEquiv.click();
      const saveBtn = view.contentEl.querySelector(".qed-save-grade-btn");
      if (saveBtn && !saveBtn.disabled) {
        saveBtn.click();
        await flushMicrotasks();
      } else if (typeof view.saveGrade === "function") {
        await view.saveGrade();
      }
    }

    const examFiles = [...h.virtualFiles.keys()].filter((p) => p.startsWith("my-work/exams/"));
    assert.equal(examFiles.length, 1, "Completing sitting grading must write report under my-work/exams/");
    assert.equal(h.plugin.data.papers.length, 1, "Completing sitting grading must push summary into data.papers");
    const paper = h.plugin.data.papers[0];
    assert.equal(paper.maxScore, 100);
    assert.ok(paper.totalScore >= 0 && paper.totalScore <= 100);
    assert.equal(paper.questions.length, 5);
  });

  test("safe timer stores paper name, opens TimerModal instead of 1-click delete, supports pause/resume, and announces actual paper on expiry", async () => {
    const h = createHarness();
    await h.plugin.onload();

    const t0 = new Date("2026-12-12T10:00:00").getTime();
    await withMockNowAsync(t0, async () => {
      await h.plugin.startPracticeFinal("Practice Final Walkthrough");
    });

    assert.ok(h.plugin.data.timer, "Timer must be active");
    assert.equal(h.plugin.data.timer.paper, "Practice Final Walkthrough");

    // Clicking status bar timer must NOT immediately delete timer (must open TimerModal)
    h.plugin.timerStatus.click();
    assert.ok(h.plugin.data.timer, "Single click on timerStatus must NOT delete timer");
    const timerModal = h.openedModals.find((m) => m instanceof h.PluginClass.TimerModal);
    assert.ok(timerModal, "Clicking timerStatus must open TimerModal");

    // Pause via TimerModal button or plugin helper
    const pauseBtn = timerModal.contentEl
      .querySelectorAll("button")
      .find((b) => /pause/i.test(b.textContent));
    assert.ok(pauseBtn, "TimerModal must provide a Pause button");
    withMockNow(t0 + 60_000, () => {
      pauseBtn.click();
    });
    assert.ok(
      Number(h.plugin.data.timer.pausedLeftMs) > 0,
      "Pausing timer must record pausedLeftMs"
    );

    // Resume via TimerModal button
    const resumeBtn = timerModal.contentEl
      .querySelectorAll("button")
      .find((b) => /resume/i.test(b.textContent) && !/sitting/i.test(b.textContent));
    assert.ok(resumeBtn, "TimerModal must provide a Resume button when paused");
    withMockNow(t0 + 120_000, () => {
      resumeBtn.click();
    });
    assert.ok(!h.plugin.data.timer.pausedLeftMs, "Resuming timer must clear pausedLeftMs");

    // Expiry announces actual paper name
    const afterExpiry = h.plugin.data.timer.endsAt + 1000;
    h.notices.length = 0;
    withMockNow(afterExpiry, () => {
      h.plugin.tickTimer();
    });
    assert.equal(h.plugin.data.timer, null, "Expired timer must clear");
    assert.ok(
      h.notices.some((n) => n.message.includes("Practice Final Walkthrough")),
      `Expiry notice must name the actual paper; got: ${h.notices.map((n) => n.message).join(" | ")}`
    );
  });
});

/* ========================================================================
 * 5. Honest readiness, 4-day spaced review queue, Home IA & migrations
 * ======================================================================== */

describe("Honest readiness, 4-day spaced queue, Home IA & migrations", () => {
  test("reading/mastering L13-L24 leaves all skills untested and handleFileOpen does not inflate streak", async () => {
    const h = createHarness();
    await h.plugin.onload();

    const lectures = h.plugin.course.lectures().filter((l) => l.number >= 13 && l.number <= 24);
    assert.equal(lectures.length, 12);

    // Open all 12 lectures via handleFileOpen -> streak must stay 0 (no passive activity inflation)
    for (const lec of lectures) {
      await h.plugin.handleFileOpen(lec.file);
    }
    assert.equal(h.plugin.streak(), 0, "handleFileOpen() must not inflate study streak");
    assert.equal(Object.keys(h.plugin.data.activity).length, 0, "handleFileOpen() must not bump activity");

    // Even after mastering all L13-L24 and marking self-checks got, readiness stays untested
    for (const lec of lectures) {
      const checks = await h.plugin.course.selfChecks(lec.file);
      for (const c of checks) h.plugin.setCheck(lec.file.path, c.id, "got");
      h.plugin.data.lectures[lec.file.path].mastered = true;
    }

    for (let s = 1; s <= 7; s++) {
      const r = h.plugin.skillReadiness(s);
      assert.equal(r.tier, "untested", `Skill ${s} must remain untested without graded attempts`);
      assert.equal(r.pct, 0, `Skill ${s} pct must be 0 when untested`);
    }
  });

  test("skillReadiness transitions: 1 cold 18/20 -> patchy; 2nd cold 19/20 -> ready; overdue review -> shaky; overconfident miss -> shaky", async () => {
    const h = createHarness();
    await h.plugin.onload();

    const now = new Date("2026-12-12T12:00:00").getTime();

    // 1 cold 18/20 -> patchy (Amendment A3 requires >= 2 graded reps)
    h.plugin.data.attemptLog.push({
      questionId: "EQB-Q48",
      skill: 1,
      fade: "F3",
      score: 18,
      maxScore: 20,
      usedHint: false,
      overconfident: false,
      elapsedSec: 300,
      misconception: null,
      at: now - 3600_000,
    });
    assert.equal(h.plugin.skillReadiness(1, now).tier, "patchy");

    // 2nd cold 19/20 -> ready
    h.plugin.data.attemptLog.push({
      questionId: "EQB-Q52",
      skill: 1,
      fade: "F3",
      score: 19,
      maxScore: 20,
      usedHint: false,
      overconfident: false,
      elapsedSec: 280,
      misconception: null,
      at: now - 1800_000,
    });
    assert.equal(h.plugin.skillReadiness(1, now).tier, "ready");

    // Overdue drill review drops tier to shaky
    h.plugin.data.reviews["EQB-Q48"] = {
      kind: "drill",
      key: "EQB-Q48",
      skill: 1,
      stage: 0,
      lapses: 1,
      dueAt: now - 60_000,
      lastAt: now - 1200_000,
    };
    assert.equal(h.plugin.skillReadiness(1, now).tier, "shaky");

    // Clear overdue review, add latest overconfident miss -> shaky
    delete h.plugin.data.reviews["EQB-Q48"];
    h.plugin.data.attemptLog.push({
      questionId: "EQB-Q55",
      skill: 1,
      fade: "F3",
      score: 12,
      maxScore: 20,
      usedHint: false,
      overconfident: true,
      elapsedSec: 400,
      misconception: "M6.3",
      at: now - 60_000,
    });
    assert.equal(h.plugin.skillReadiness(1, now).tier, "shaky");
  });

  test("scheduleReview advances 20m -> 4h -> 18h -> 30h (clamped <= examAt - 4h), graduates, resets on miss, and dueReviews excludes L25/L26 and Q79-Q83", async () => {
    const h = createHarness();
    await h.plugin.onload();

    const examMs = new Date("2026-12-15T16:15:00").getTime();
    h.plugin.data.settings.examAt = "2026-12-15T16:15";
    const t0 = new Date("2026-12-10T10:00:00").getTime();

    // First miss -> stage 0, lapses 0, +20m
    h.plugin.scheduleReview("EQB-Q48", { kind: "drill", key: "EQB-Q48", skill: 1 }, false, t0);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].stage, 0);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].lapses, 0);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].dueAt, t0 + 20 * 60e3);

    // Second miss -> resets stage 0, lapses++
    const tFail = t0 + 20 * 60e3;
    h.plugin.scheduleReview("EQB-Q48", { kind: "drill", key: "EQB-Q48", skill: 1 }, false, tFail);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].stage, 0);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].lapses, 1);

    // Pass -> Stage 1 (+4h)
    const t1 = tFail + 20 * 60e3;
    h.plugin.scheduleReview("EQB-Q48", { kind: "drill", key: "EQB-Q48", skill: 1 }, true, t1);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].stage, 1);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].dueAt, t1 + 4 * 3600e3);

    // Pass -> Stage 2 (+18h)
    const t2 = t1 + 4 * 3600e3;
    h.plugin.scheduleReview("EQB-Q48", { kind: "drill", key: "EQB-Q48", skill: 1 }, true, t2);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].stage, 2);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].dueAt, t2 + 18 * 3600e3);

    // Pass -> Stage 3 (+30h)
    const t3 = t2 + 18 * 3600e3;
    h.plugin.scheduleReview("EQB-Q48", { kind: "drill", key: "EQB-Q48", skill: 1 }, true, t3);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].stage, 3);
    assert.equal(h.plugin.data.reviews["EQB-Q48"].dueAt, t3 + 30 * 3600e3);

    // Pass from Stage 3 -> graduated (deleted)
    const t4 = t3 + 30 * 3600e3;
    h.plugin.scheduleReview("EQB-Q48", { kind: "drill", key: "EQB-Q48", skill: 1 }, true, t4);
    assert.equal(h.plugin.data.reviews["EQB-Q48"], undefined, "Passing stage 3 must graduate and delete review");

    // Clamping test: near examAt, +18h must clamp to examMs - 4h
    const nearExam = examMs - 10 * 3600e3;
    h.plugin.scheduleReview("EQB-Q53", { kind: "drill", key: "EQB-Q53", skill: 4 }, false, nearExam - 3600e3);
    h.plugin.scheduleReview("EQB-Q53", { kind: "drill", key: "EQB-Q53", skill: 4 }, true, nearExam - 1800e3);
    h.plugin.scheduleReview("EQB-Q53", { kind: "drill", key: "EQB-Q53", skill: 4 }, true, nearExam);
    assert.equal(
      h.plugin.data.reviews["EQB-Q53"].dueAt,
      examMs - 4 * 3600e3,
      "Due time must clamp to examAt - 4h"
    );

    // dueReviews() sorting & off-final exclusion (L25/L26 and Q79-Q83)
    const checkNow = examMs - 2 * 3600e3;
    h.plugin.data.reviews["EQB-Q79"] = { kind: "drill", key: "EQB-Q79", skill: 0, stage: 0, lapses: 0, dueAt: checkNow - 5000, lastAt: checkNow - 9000 };
    h.plugin.data.reviews["wiki/lectures/L25 Countability and Diagonalization.md::Q1"] = {
      kind: "check",
      key: "wiki/lectures/L25 Countability and Diagonalization.md::Q1",
      path: "wiki/lectures/L25 Countability and Diagonalization.md",
      skill: 0,
      stage: 0,
      lapses: 0,
      dueAt: checkNow - 4000,
      lastAt: checkNow - 9000,
    };
    h.plugin.data.reviews["wiki/lectures/L26 Computability and Reductions.md::Q1"] = {
      kind: "check",
      key: "wiki/lectures/L26 Computability and Reductions.md::Q1",
      path: "wiki/lectures/L26 Computability and Reductions.md",
      skill: 0,
      stage: 0,
      lapses: 0,
      dueAt: checkNow - 3000,
      lastAt: checkNow - 9000,
    };
    h.plugin.data.reviews["MD-D1"] = {
      kind: "drill",
      key: "MD-D1",
      skill: 7,
      stage: 0,
      lapses: 0,
      dueAt: examMs - 5 * 3600e3, // strictly earlier than EQB-Q53 (examMs - 4h)
      lastAt: examMs - 6 * 3600e3,
    };

    const due = h.plugin.dueReviews(checkNow);
    const dueKeys = due.map((d) => d.key || d.itemKey);
    assert.ok(!dueKeys.some((k) => /EQB-Q(79|80|81|82|83)/.test(k)), "dueReviews() must exclude Q79-Q83");
    assert.ok(!dueKeys.some((k) => /L25|L26/.test(k)), "dueReviews() must exclude L25 and L26");
    assert.equal(dueKeys[0], "MD-D1", "dueReviews() must sort ascending by dueAt");
    assert.equal(dueKeys[1], "EQB-Q53");
  });

  test("QedHomeView in final mode puts .qed-skills before .qed-chain, excludes L27 from M8, hides trap explanation & excludes M8.5-M8.7, and shifts countdown phases", async () => {
    const h = createHarness();
    await h.plugin.onload();
    h.plugin.data.settings.homeMode = "final";
    h.plugin.data.settings.examAt = "2026-12-15T16:15";

    const view = h.createHomeView();
    const drillTime = new Date("2026-12-11T16:15:00").getTime();
    await withMockNowAsync(drillTime, async () => {
      await view.onOpen();
    });

    const all = view.contentEl.all();
    const skillsEl = view.contentEl.querySelector(".qed-skills");
    const chainEl = view.contentEl.querySelector(".qed-chain");
    assert.ok(skillsEl, "Home view must render .qed-skills");
    assert.ok(chainEl, "Home view must render .qed-chain");
    assert.ok(
      all.indexOf(skillsEl) < all.indexOf(chainEl),
      ".qed-skills must appear before .qed-chain in DOM order in final mode"
    );

    // Proof chain collapsed inside <details class="qed-drawer">
    const drawer = view.contentEl.querySelector("details.qed-drawer");
    assert.ok(drawer, "Proof chain must be wrapped in <details class='qed-drawer'> in final mode");
    assert.equal(drawer.open, false, "Proof chain drawer must default collapsed in final mode");

    // Module 8 contains stations 23, 24, 25, 26 (no 27)
    const modules = view.contentEl.querySelectorAll(".qed-module");
    assert.equal(modules.length, 8);
    const m8Stations = modules[7]
      .querySelectorAll(".qed-station")
      .map((s) => s.textContent.trim());
    assert.deepEqual(m8Stations, ["23", "24", "25", "26"], "M8 must contain only L23-L26 (L27 unbundled)");

    // Active-recall trap card hides explanation initially and excludes M8.5-M8.7
    const explanation = view.contentEl.querySelector(".qed-trap-explanation");
    assert.ok(explanation, "Trap card must render .qed-trap-explanation");
    assert.ok(explanation.hasClass("is-hidden"), "Trap explanation must start hidden (.is-hidden)");
    const revealBtn = view.contentEl.querySelector(".qed-trap-reveal");
    assert.ok(revealBtn, "Trap card must render .qed-trap-reveal button");
    revealBtn.click();
    assert.equal(explanation.hasClass("is-hidden"), false, "Clicking .qed-trap-reveal must reveal explanation");

    const seenTrapIds = new Set();
    const trapPanel = view.contentEl.querySelector(".qed-trap");
    assert.ok(trapPanel, "Home view must render .qed-trap panel");
    for (let step = 0; step < 60; step++) {
      const idEl = trapPanel.querySelector(".qed-trap-id");
      if (idEl) {
        const m = idEl.textContent.match(/M\d+\.\d+/);
        if (m) seenTrapIds.add(m[0]);
      }
      const nextBtn = trapPanel.querySelector('button[aria-label="Another trap"]');
      if (nextBtn) {
        nextBtn.click();
        await flushMicrotasks();
      } else {
        view.trapOffset++;
        await view.renderTrap(trapPanel, "final");
      }
    }
    assert.ok(seenTrapIds.size >= 10, "Cycling traps should visit multiple misconceptions");
    for (const offTrap of ["M8.5", "M8.6", "M8.7"]) {
      assert.ok(!seenTrapIds.has(offTrap), `Final-mode trap card must exclude ${offTrap}`);
    }

    // Countdown has edit button and shifts phase classes across mock timestamps
    assert.ok(view.contentEl.querySelector(".qed-countdown-edit"), "Countdown must include .qed-countdown-edit button");
    const examMs = new Date("2026-12-15T16:15:00").getTime();
    const seenPhases = new Set();
    for (const hoursBefore of [96, 72, 60, 48, 36, 24, 18, 12]) {
      withMockNow(examMs - hoursBefore * 3600e3, () => {
        view.updateCountdown();
        for (const cls of ["is-phase-drill", "is-phase-rehearsal", "is-phase-taper"]) {
          if (view.countdownEl.hasClass(cls)) seenPhases.add(cls);
        }
      });
    }
    assert.ok(seenPhases.has("is-phase-drill"), "Countdown must enter is-phase-drill");
    assert.ok(seenPhases.has("is-phase-rehearsal"), "Countdown must enter is-phase-rehearsal");
    assert.ok(seenPhases.has("is-phase-taper"), "Countdown must enter is-phase-taper");

    withMockNow(new Date("2026-12-15T10:00:00").getTime(), () => {
      view.updateCountdown();
      assert.ok(view.countdownEl.hasClass("is-today"), "Exam morning must add is-today");
    });
    withMockNow(examMs + 30 * 60e3, () => {
      view.updateCountdown();
      assert.ok(view.countdownEl.hasClass("is-live"), "During exam window must add is-live");
    });
    withMockNow(examMs + 5 * 3600e3, () => {
      view.updateCountdown();
      assert.ok(view.countdownEl.hasClass("is-done"), "After exam window must add is-done");
    });

    // onClose clears renderHandle
    view.renderSoon();
    const handle = view.renderHandle;
    await view.onClose();
    assert.equal(h.pendingTimeouts.has(handle), false, "QedHomeView.onClose() must clear pending renderHandle");
  });

  test("loadState() migrates practiceMinutes 120->150, keeps custom examAt, and does NOT rewrite 2026-12-15T16:15 (Amendment A1)", async () => {
    // Saved custom examAt is preserved while 120 -> 150 migrates
    const hCustom = createHarness({
      savedData: {
        settings: { practiceMinutes: 120, examAt: "2026-12-19T14:00" },
      },
    });
    await hCustom.plugin.loadState();
    assert.equal(hCustom.plugin.data.settings.practiceMinutes, 150);
    assert.equal(hCustom.plugin.data.settings.examAt, "2026-12-19T14:00");
    assert.equal(hCustom.plugin.data.settingsVersion, 4);
    assert.ok(hCustom.plugin.data.attempts && Array.isArray(hCustom.plugin.data.attemptLog));
    assert.ok(hCustom.plugin.data.reviews && Array.isArray(hCustom.plugin.data.papers));

    // Saved class-sitting date 2026-12-15T16:15 is NOT rewritten (Amendment A1)
    const hClass = createHarness({
      savedData: {
        settingsVersion: 2,
        settings: { practiceMinutes: 150, examAt: "2026-12-15T16:15" },
      },
    });
    await hClass.plugin.loadState();
    assert.equal(
      hClass.plugin.data.settings.examAt,
      "2026-12-15T16:15",
      "Migration must NOT rewrite saved 2026-12-15T16:15 (Amendment A1)"
    );
    assert.equal(hClass.plugin.data.settingsVersion, 4);
  });
});

/* ========================================================================
 * 6. UX-audit regression tests
 * ======================================================================== */

describe("UX-audit regressions", () => {
  test("onunload() flushes pending debounced saveData immediately", async () => {
    const h = createHarness();
    await h.plugin.onload();

    h.savedSnapshots.length = 0;
    h.plugin.data.quizAnswered = 7;
    h.plugin.saveProgress();
    assert.equal(h.savedSnapshots.length, 0, "Debounced saveProgress should not fire synchronously");

    h.plugin.onunload();
    assert.equal(h.savedSnapshots.length, 1, "onunload() must flush pending debounced saveData");
    assert.equal(h.savedSnapshots[0].quizAnswered, 7);
  });

  test("QuizModal ignores Cmd/Ctrl/Alt+1 and excludes L25/L26 by default", async () => {
    const h = createHarness();
    await h.plugin.onload();

    const pool = await h.plugin.quizPool(null);
    assert.ok(pool.length > 0);
    const quiz = new h.PluginClass.QuizModal(h.plugin, pool, "Final scope");
    await quiz.open();
    await flushMicrotasks();
    await quiz.revealAnswer();

    // Modifier chords must NOT grade the card
    for (const mod of [{ metaKey: true }, { ctrlKey: true }, { altKey: true }]) {
      quiz.onKey(Object.assign({ key: "1", target: new El("div"), preventDefault() {} }, mod));
      assert.equal(quiz.asked, 0, `QuizModal.onKey must ignore modifier chord ${JSON.stringify(mod)}`);
    }

    // Default QuizModal / quizPool excludes L25 and L26
    for (let i = 0; i < 40; i++) {
      const picked = quiz.pick();
      assert.ok(
        picked.lecture.number !== 25 && picked.lecture.number !== 26,
        `Default QuizModal must exclude L25/L26; picked L${picked.lecture.number}`
      );
    }

    // Explicit filter can still query L25/L26 when asked
    const offPool = await h.plugin.quizPool((l) => [25, 26].includes(l.number));
    assert.ok(offPool.length > 0, "Explicit L25/L26 quizPool filter must still work");
    quiz.close();
  });

  test("toggleMastered() toggles cleanly at both 0/N and N/N self-checks, and prettyImageName strips PF-", async () => {
    const h = createHarness();
    await h.plugin.onload();

    assert.equal(h.PluginClass.prettyImageName("PF-practice-final-mst.svg"), "practice final mst");

    const l08 = h.plugin.course.lectures().find((l) => l.number === 8);
    const l09 = h.plugin.course.lectures().find((l) => l.number === 9);
    assert.ok(l08 && l09, "L08 and L09 lectures must exist");
    const checks09 = await h.plugin.course.selfChecks(l09.file);
    assert.ok(checks09.length >= 5, "L09 must have self-checks");

    // At 0/N (L08): toggle ON then OFF
    assert.equal(h.plugin.toggleMastered(l08.file.path), true);
    assert.equal((await h.plugin.lectureProgress(l08)).mastered, true);
    assert.equal(h.plugin.toggleMastered(l08.file.path), false);
    assert.equal((await h.plugin.lectureProgress(l08)).mastered, false);

    // At N/N (fresh L09): mark all self-checks "got" -> auto-mastered
    for (const c of checks09) h.plugin.setCheck(l09.file.path, c.id, "got");
    assert.equal((await h.plugin.lectureProgress(l09)).mastered, true);

    // Toggle OFF at N/N must actually unmaster (no auto-mastery contradiction)
    assert.equal(h.plugin.toggleMastered(l09.file.path), false);
    assert.equal((await h.plugin.lectureProgress(l09)).mastered, false);

    // Toggle back ON at N/N
    assert.equal(h.plugin.toggleMastered(l09.file.path), true);
    assert.equal((await h.plugin.lectureProgress(l09)).mastered, true);
  });

  test("self-check post-processor renders .qed-chip-open on collapsed callouts (zero fake credit) and accessible Solid/Again buttons when open", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const l08File = h.getFile("L08 Mathematical Induction");
    assert.ok(l08File);
    assert.ok(h.postProcessors.length >= 1, "Markdown post-processor must be registered");

    // 1) Collapsed callout -> .qed-chip-open, clicking does NOT mark "got"
    const containerCollapsed = new El("div");
    const collapsed = containerCollapsed.createDiv({
      cls: "callout is-collapsed",
      attr: { "data-callout": "question" },
    });
    collapsed.createDiv({ cls: "callout-title", text: "Q1. State the base case." });
    collapsed.createDiv({ cls: "callout-content", text: "Check P(1)." });

    for (const pp of h.postProcessors) {
      pp(containerCollapsed, { sourcePath: l08File.path, frontmatter: { type: "lecture" } });
    }

    const openChip = collapsed.querySelector(".qed-chip-open");
    assert.ok(openChip, "Collapsed self-check callout must render .qed-chip-open");
    assert.equal(collapsed.querySelector(".qed-chip-solid"), null, "Collapsed callout must not render 1-click solid credit");

    openChip.click();
    const stateAfterCollapsedClick = h.plugin.data.lectures[l08File.path];
    assert.equal(
      stateAfterCollapsedClick?.checks?.Q1,
      undefined,
      "Clicking .qed-chip-open on collapsed callout must not award fake credit"
    );

    // 2) Unfolded callout -> accessible Solid and Again <button> controls
    const containerOpen = new El("div");
    const unfolded = containerOpen.createDiv({
      cls: "callout",
      attr: { "data-callout": "question" },
    });
    unfolded.createDiv({ cls: "callout-title", text: "Q1. State the base case." });
    unfolded.createDiv({ cls: "callout-content", text: "Check P(1)." });

    for (const pp of h.postProcessors) {
      pp(containerOpen, { sourcePath: l08File.path, frontmatter: { type: "lecture" } });
    }

    const solidBtn = unfolded.querySelector(".qed-chip-solid");
    const againBtn = unfolded.querySelector(".qed-chip-again");
    assert.ok(solidBtn && solidBtn.tag === "button", "Unfolded callout must render .qed-chip-solid <button>");
    assert.ok(againBtn && againBtn.tag === "button", "Unfolded callout must render .qed-chip-again <button>");
    assert.ok(solidBtn.getAttribute("aria-label"), ".qed-chip-solid must have aria-label");
    assert.ok(againBtn.getAttribute("aria-label"), ".qed-chip-again must have aria-label");

    solidBtn.click();
    assert.equal(h.plugin.data.lectures[l08File.path].checks.Q1, "got");
  });
});

/* ========================================================================
 * 7. Zero-plugin templates & read-only disk invariant
 * ======================================================================== */

describe("Zero-plugin templates & read-only disk guarantee", () => {
  test("zero-plugin templates _templates/proof-attempt.md and _templates/exam-sitting.md exist", () => {
    for (const rel of ["_templates/proof-attempt.md", "_templates/exam-sitting.md"]) {
      const abs = path.join(VAULT_DIR, rel);
      assert.ok(fs.existsSync(abs), `Missing template ${rel}`);
      assert.ok(fs.readFileSync(abs, "utf8").trim().length > 100, `Template ${rel} must be populated`);
    }
  });
});

after(() => {
  if (!MY_WORK_EXISTED_BEFORE) {
    assert.equal(
      fs.existsSync(path.join(VAULT_DIR, "my-work")),
      false,
      "Test suite must never write real files into assets/template-brain/my-work/"
    );
  }
});

/* ========================================================================
 * 7. Math-Brain chat: Claude Code as a read-only tutor inside Obsidian
 * ======================================================================== */

describe("Math-Brain chat", () => {
  function chatHarness(script) {
    const h = createHarness();
    const fake = fakeClaude(script);
    return h.plugin.onload().then(() => {
      const client = h.plugin.brainClient;
      client.spawnImpl = fake.spawn;
      client._resolved = { command: "claude", path: "/fake/bin/claude", env: { PATH: "/fake/bin" } };
      return { h, fake, client };
    });
  }

  test("normalizeMath converts \\( \\) and \\[ \\] to dollar delimiters and leaves $…$ alone; stripBanner drops the ASCII banner", () => {
    const h = createHarness();
    const { normalizeMath, stripBanner } = h.PluginClass;
    assert.equal(normalizeMath("level is \\(d(a,v)\\) and \\[\\sum_i x_i\\]"), "level is $d(a,v)$ and $$\\sum_i x_i$$");
    assert.equal(normalizeMath("keep $x^2$ and $$y$$"), "keep $x^2$ and $$y$$");
    const banner = "```\n     .--------------------------------------------------.\n     |   ∀x ∃y  P(x,y)   |\n     Discrete Math Foundations Brain  .  Stevens CS 810-B\n```\nHello";
    assert.equal(stripBanner(banner), "Hello");
  });

  test("normalizeMath keeps table rows whole: bare pipes inside math on a table row become \\vert, escaped pipes, prose and currency stay", () => {
    const h = createHarness();
    const { normalizeMath, protectTablePipes } = h.PluginClass;
    // The rubric table that split "$|w| \ge p$" into three cells (chat bug, 2026-12-22).
    assert.equal(
      normalizeMath("| $w$ depends on $p$, shown in $L_B$, $|w| \\ge p$ | 4 | Step 1 |"),
      "| $w$ depends on $p$, shown in $L_B$, $\\vert w\\vert \\ge p$ | 4 | Step 1 |"
    );
    assert.equal(normalizeMath("| split | $|xy| \\le p$ |"), "| split | $\\vert xy\\vert \\le p$ |");
    // \( \) delimiters are converted first, so they get the same protection.
    assert.equal(normalizeMath("| a | \\(|x|\\) |"), "| a | $\\vert x\\vert$ |");
    // Display math, \left|…\right|, a pipe before a digit, and the LaTeX double bar \| (left alone).
    assert.equal(
      protectTablePipes("| $$|a|$$ | $\\left| x \\right|$ | $a|3$ | $\\|v\\|$ |"),
      "| $$\\vert a\\vert$$ | $\\left\\vert x \\right\\vert$ | $a\\vert3$ | $\\|v\\|$ |"
    );
    // Not a table row: math pipes are kept as written, so saved notes stay faithful.
    const prose = "Then $|A \\cup B| = |A| + |B| - |A \\cap B|$ and $\\{x \\mid x > 0\\}$.";
    assert.equal(protectTablePipes(prose), prose);
    // Obsidian does not treat "$5 | sells $" as math (space before the closing $), and neither do we.
    assert.equal(protectTablePipes("| costs $5 | sells $10 |"), "| costs $5 | sells $10 |");
    assert.equal(protectTablePipes(""), "");
  });

  test("a new answer follows the reader at the bottom, never jumps to the top, and a reader who scrolled up stays put with a Latest button", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const client = h.plugin.brainClient;
    client._resolved = { command: "claude", path: "/fake/bin/claude", env: { PATH: "/fake/bin" } };
    const children = [];
    const spawnTurn = (file, args) => {
      const child = new EventEmitter();
      child.stdout = new EventEmitter();
      child.stderr = new EventEmitter();
      child.stdin = { ended: null, end(d) { this.ended = String(d); } };
      child.kill = () => setImmediate(() => child.emit("close", null));
      if (!args.includes("--version") && !(args[0] === "auth")) children.push(child);
      else setImmediate(() => {
        child.stdout.emit("data", args.includes("--version") ? "2.1.293 (Claude Code)\n" : JSON.stringify({ loggedIn: true }) + "\n");
        child.emit("close", 0);
      });
      return child;
    };
    client.spawnImpl = spawnTurn;
    const emit = (child, ev) => child.stdout.emit("data", JSON.stringify(ev) + "\n");
    const delta = (child, text) => emit(child, { type: "stream_event", event: { type: "content_block_delta", delta: { type: "text_delta", text } } });
    const tick = async () => {
      for (const [id, t] of [...h.pendingTimeouts]) {
        h.pendingTimeouts.delete(id);
        t.fn();
      }
      for (let i = 0; i < 4; i++) await flushMicrotasks();
    };

    const view = h.createChatView();
    await client.checkSetup();
    await view.drawChat();
    const list = view._list;
    // The fake DOM has no layout: give the list a viewport of 400 px and a content height we control.
    const geom = { h: 400 };
    Object.defineProperty(list, "scrollHeight", { get: () => geom.h, configurable: true });
    Object.defineProperty(list, "clientHeight", { get: () => 400, configurable: true });
    list.scrollTop = 0;
    const scroll = (top) => {
      list.scrollTop = top;
      list.dispatchEvent({ type: "scroll" });
    };
    const jump = view.contentEl.querySelector(".qed-chat-jump");
    assert.ok(jump && !jump.hasClass("is-visible"), "no button while at the end");

    // Turn 1, following: the question and live bubble are added to the same list, which follows the text.
    assert.ok(await view.submit("explain BFS levels"));
    assert.equal(view._list, list, "starting a turn does not rebuild the list");
    const t1 = children[0];
    emit(t1, { type: "system", subtype: "init", session_id: "s-scroll" });
    delta(t1, "Level $k$ holds the vertices at distance $k$. ");
    geom.h = 900;
    await tick();
    assert.equal(list.scrollTop, 900, "at the bottom, new text is followed");

    // The reader scrolls up to re-read: they stay there and the button appears.
    scroll(120);
    assert.ok(jump.hasClass("is-visible"), "scrolled up: the Latest button shows");
    delta(t1, "Every tree edge joins consecutive levels. ");
    geom.h = 1400;
    await tick();
    assert.equal(list.scrollTop, 120, "scrolled up: new text does not move the reader");
    assert.ok(jump.hasClass("has-new"), "and the button flags the new text below");

    // The answer finishes: the bubble is finished in place, nothing jumps to the top.
    emit(t1, { type: "result", subtype: "success", is_error: false, result: "", session_id: "s-scroll" });
    t1.emit("close", 0);
    for (let i = 0; i < 6; i++) await flushMicrotasks();
    assert.equal(view.busy, false);
    assert.equal(view._list, list, "finishing a turn does not rebuild the list");
    assert.equal(list.scrollTop, 120, "the reader is still where they were");
    assert.equal(view.contentEl.querySelectorAll(".qed-chat-msg.is-live").length, 0);
    assert.equal(view.contentEl.querySelectorAll(".qed-chat-msg.is-assistant").length, 1);
    assert.equal(view.contentEl.querySelector(".qed-chat-send").textContent, "Send");
    assert.ok(jump.hasClass("is-visible"));

    // Latest jumps to the end and following resumes.
    jump.click();
    assert.equal(list.scrollTop, 1400);
    assert.ok(!jump.hasClass("is-visible") && !jump.hasClass("has-new"));

    // Turn 2 while at the end: it follows again, including after the answer completes.
    assert.ok(await view.submit("and the cross edges?"));
    const t2 = children[1];
    delta(t2, "Cross edges stay within a level or go one level up.");
    geom.h = 1900;
    await tick();
    assert.equal(list.scrollTop, 1900);
    emit(t2, { type: "result", subtype: "success", is_error: false, result: "", session_id: "s-scroll" });
    geom.h = 2000;
    t2.emit("close", 0);
    for (let i = 0; i < 6; i++) await flushMicrotasks();
    assert.equal(list.scrollTop, 2000, "the finished answer is followed to its end");

    // A full redraw (for example the Open note toggle) keeps a scrolled-up reader's place.
    scroll(300);
    const redraw = view.drawChat();
    Object.defineProperty(view._list, "scrollHeight", { get: () => geom.h, configurable: true });
    Object.defineProperty(view._list, "clientHeight", { get: () => 400, configurable: true });
    view._list.scrollTop = 0; // a fresh list starts at the top, as in the browser
    await redraw;
    assert.equal(view._list.scrollTop, 300, "a redraw restores the reader's offset instead of the top");
  });

  test("first turn spawns claude -p read-only with the brain preloaded; second turn resumes the captured session", async () => {
    const { h, fake, client } = await chatHarness((n) =>
      n === 1
        ? { events: streamedAnswer("sess-123", "A **BFS tree** has $\\text{level}(v) = d(a, v)$. See [[Breadth-First Search]].") }
        : { events: streamedAnswer("sess-123", "With edge $cd$ there are two shortest paths.") }
    );
    const view = h.createChatView();
    await view.drawChat();
    h.setActiveFile(h.getFile("L18 Graph Traversals"));

    assert.ok(await view.submit("what's a BFS tree?"));
    assert.ok(await settleChat(view), "turn must finish");

    assert.equal(fake.calls.length, 1);
    const { file, args, opts, child } = fake.calls[0];
    assert.equal(file, "/fake/bin/claude");
    assert.ok(args.includes("-p"));
    assert.equal(args[args.indexOf("--output-format") + 1], "stream-json");
    assert.ok(args.includes("--include-partial-messages"));
    assert.equal(args[args.indexOf("--tools") + 1], "Read,Grep,Glob");
    assert.equal(args[args.indexOf("--permission-mode") + 1], "dontAsk");
    assert.ok(args.includes("--add-dir") && args[args.indexOf("--add-dir") + 1] === VAULT_DIR, "vault must be an allowed directory");
    assert.ok(!args.includes("--resume"), "first turn starts a fresh session");
    assert.ok(args.includes("--strict-mcp-config") && args.includes("--disable-slash-commands"), "chat sessions load no MCP servers or skills");
    assert.equal(args[args.indexOf("--setting-sources") + 1], "", "chat sessions ignore user settings (plugins, hooks)");
    assert.equal(opts.cwd, REPO_ROOT, "the child runs from the brain root so CLAUDE.md loads");
    assert.ok(client.extraPathDirs().includes("/opt/homebrew/bin"), "PATH probe covers the usual install folders");

    const sys = args[args.indexOf("--append-system-prompt") + 1];
    assert.ok(sys.includes(VAULT_DIR), "system prompt names the vault");
    assert.ok(sys.includes("Study Tutor Mode"), "system prompt preloads SKILL.md");
    assert.ok(sys.includes("$...$"), "system prompt asks for dollar math");
    assert.ok(!sys.includes("Read.  Picture.  Prove."), "banner stripped from the preloaded skill");
    assert.ok(!sys.includes("2026-12-2" + "2"), "no personal schedule leaks into the prompt");

    assert.ok(child.stdin.ended.startsWith("what's a BFS tree?"), "the question goes in on stdin");
    assert.ok(child.stdin.ended.includes("[Context from Obsidian]") && child.stdin.ended.includes("L18 Graph Traversals"), "open note travels as context");

    assert.equal(h.plugin.data.chat.sessionId, "sess-123");
    const msgs = h.plugin.data.chat.messages;
    assert.equal(msgs.length, 2);
    assert.equal(msgs[0].role, "user");
    assert.equal(msgs[1].role, "assistant");
    assert.ok(msgs[1].text.includes("$\\text{level}(v) = d(a, v)$"));
    assert.equal(msgs[1].costUsd, 0.0123);
    assert.ok(h.renderedMarkdown.some((md) => md.includes("[[Breadth-First Search]]")), "answer rendered through MarkdownRenderer");
    assert.ok(view.contentEl.querySelector(".qed-chat-msg.is-assistant a.internal-link"), "wikilink is clickable");
    assert.equal(view.error, null);

    assert.ok(await view.submit("and with edge cd?"));
    assert.ok(await settleChat(view));
    const args2 = fake.calls[1].args;
    assert.equal(args2[args2.indexOf("--resume") + 1], "sess-123", "second turn resumes the session");
    assert.equal(h.plugin.data.chat.messages.length, 4);
    assert.ok(client.child === null, "no child left running");
  });

  test("Proof Studio context says hints-only before commit; stop ends a turn with a partial answer", async () => {
    const { h, fake } = await chatHarness(() => ({ events: [] , code: 0 }));
    const view = h.createChatView();
    await view.drawChat();
    view.pendingContext = { kind: "studio", id: "Q54", title: "BFS", skill: 3, prompt: "Prove sp(u,v) = …", sourcePath: "wiki/exams/Exam Question Bank.md", committed: false, committedLines: [] };
    await view.submit("hint please");
    const sent = fake.calls[0].child.stdin.ended;
    assert.ok(sent.includes("NOT committed"), "uncommitted attempts get hints only");
    assert.ok(sent.includes("Q54"));
    assert.ok(view.busy, "turn in flight");
    view.liveText = "Think about levels";
    view.stopTurn();
    assert.equal(view.busy, false);
    const last = h.plugin.data.chat.messages.at(-1);
    assert.equal(last.role, "assistant");
    assert.equal(last.partial, true);
    assert.ok(fake.calls[0].child.killed, "child was killed");
    await settleChat(view);
    assert.equal(h.plugin.data.chat.messages.length, 2, "late close event does not add a second bubble");
  });

  test("missing Claude Code, a non-zero exit, a result error and mobile all surface as friendly errors without throwing", async () => {
    const { h, fake, client, } = await chatHarness((n) => {
      if (n === 1) return { spawnError: "ENOENT" };
      if (n === 2) return { code: 127, stderr: "zsh: command not found: claude" };
      return { events: [{ type: "result", subtype: "error_during_execution", is_error: true, result: "Not logged in. Run claude in Terminal.", session_id: "s-err" }], code: 1 };
    });
    const view = h.createChatView();
    await view.drawChat();

    await view.submit("hello");
    assert.ok(await settleChat(view));
    assert.match(view.error, /Claude Code not found/);
    assert.ok(view.contentEl.querySelector(".qed-chat-error"), "error shown in the panel");
    assert.equal(client.setup.stage, "command", "a missing command flips the setup status");
    assert.ok(view.contentEl.querySelector(".qed-setup"), "and the guide appears");
    client.setup = null; // the user fixed it; the next check passes through the fake probes

    await view.submit("hello again");
    assert.ok(await settleChat(view));
    assert.match(view.error, /exited with code 127/);

    client.setup = null;
    await view.submit("third");
    assert.ok(await settleChat(view));
    assert.match(view.error, /Not logged in/);
    assert.equal(h.plugin.data.chat.messages.filter((m) => m.role === "assistant").length, 0, "errors add no assistant bubbles");
    assert.equal(fake.calls.length, 3);

    assert.equal(client.setup.stage, "login", "a 'not logged in' result flips the status to the guide");
    client.setup = { ok: true, stage: "ok" }; // pretend the check passed, so the send path itself reports the missing command
    client._resolved = { command: "claude", path: null, env: {} };
    await view.submit("fourth");
    assert.match(view.error, /Claude Code not found/);
    assert.equal(fake.calls.length, 3, "no spawn when the command is unresolved");

    h.obsidianMock.Platform.isDesktopApp = false;
    try {
      client._resolved = { command: "claude", path: "/fake/bin/claude", env: {} };
      client.setup = null;
      const sent = await view.submit("fifth");
      assert.equal(sent, false, "nothing is sent on a phone");
      const card = view.contentEl.querySelector(".qed-setup");
      assert.ok(card && /desktop/i.test(card.textContent), "the guide explains the desktop requirement");
    } finally {
      h.obsidianMock.Platform.isDesktopApp = true;
      client.setup = null;
    }
    assert.ok(view.contentEl.querySelector(".qed-chat-input"), "composer still usable");
  });

  test("Save writes the transcript only under my-work/chats/ and New chat forgets the session", async () => {
    const { h } = await chatHarness(() => ({ events: streamedAnswer("sess-9", "Use \\(k = d(u,v)\\) as the level.") }));
    const view = h.createChatView();
    await view.drawChat();
    await view.submit("define k");
    assert.ok(await settleChat(view));

    const saved = await view.saveTranscript();
    assert.ok(saved && saved.startsWith("my-work/chats/"), `saved under my-work/chats, got ${saved}`);
    assert.ok(saved.endsWith("-math-brain-chat.md"));
    const content = h.virtualFiles.get(saved);
    assert.ok(content.includes('type: "math-brain-chat"'));
    assert.ok(content.includes("> [!question] You"));
    assert.ok(content.includes("$k = d(u,v)$"), "math normalized to dollar delimiters in the saved note");
    for (const p of h.virtualFiles.keys()) assert.ok(!p.startsWith("wiki/"), "never writes inside wiki/");

    h.plugin.resetChat();
    assert.deepEqual(h.plugin.data.chat, { sessionId: null, startedAt: null, messages: [] });
    assert.ok(view.contentEl.querySelector(".qed-chat-chip"), "suggestion chips return on an empty chat");
  });

  test("settings tab shows the Math-Brain group and the brain folder auto-detects this repo", async () => {
    const { h, client } = await chatHarness(() => ({}));
    const root = client.brainRoot();
    assert.equal(root.dir, REPO_ROOT);
    assert.equal(root.how, "repo");
    assert.ok(root.skillPath.endsWith("SKILL.md"));
    const tab = h.plugin._settingTab;
    assert.ok(tab, "setting tab registered");
    assert.doesNotThrow(() => tab.display());
  });
});

/* ========================================================================
 * 8. Math-Brain review: rubric-anchored LLM grading of committed answers
 * ======================================================================== */

describe("Math-Brain review", () => {
  const PL_REVIEW = {
    items: [
      { id: "order", earned: true, comment: "L1 declares $p$ arbitrary." },
      { id: "negated-end", earned: false, comment: "L4 never states $xy^0z \\notin L$." },
      { id: "w-choice", earned: true, comment: "L2 picks $1^{p+2}(01)^p$ with $|w| \\ge p$." },
      { id: "split", earned: true, comment: "L3 takes an arbitrary split with both constraints." },
      { id: "pump-dir", earned: "partial", comment: "Pumps down but does not say why up fails." },
      { id: "count-justify", earned: false, comment: "No count of 11 versus 01 after pumping." },
      { id: "bogus-id", earned: true, comment: "ignored" },
    ],
    firstDivergenceLine: 4,
    verdict: "Right construction, unfinished justification.",
    strengths: ["Borderline string", "Arbitrary split"],
    fixes: ["State that $xz$ has at most $p+1$ ones so #11 ≤ #01.", "Close with 'so L is not regular'."],
    misconception: "M8.1",
    confidence: "high",
  };

  function reviewHarness(script) {
    const h = createHarness();
    const fake = fakeClaude(script);
    return h.plugin.onload().then(() => {
      const client = h.plugin.brainClient;
      client.spawnImpl = fake.spawn;
      client._resolved = { command: "claude", path: "/fake/bin/claude", env: { PATH: "/fake/bin" } };
      return { h, fake, client };
    });
  }

  const jsonResult = (review, extra = {}) => ({
    events: [{ type: "result", subtype: "success", is_error: false, result: JSON.stringify(review), session_id: "g-1", total_cost_usd: 0.42, ...extra }],
  });

  test("normalizeReview recomputes the score from earned rubric ids (partial and unknown ids ignored, missing ids added as not earned)", async () => {
    const { client, h } = await reviewHarness(() => ({}));
    const rubric = h.PluginClass.RUBRICS["pumping-lemma"];
    const packet = { rubric, maxScore: 20 };
    const r = client.normalizeReview(PL_REVIEW, packet);
    assert.deepEqual([...r.earnedIds].sort(), ["order", "split", "w-choice"]);
    const expected = callRubricScore(h.PluginClass.computeRubricScore, "pumping-lemma", ["order", "split", "w-choice"], 20);
    assert.equal(r.score, expected.score, "score is the course split applied to the earned ids");
    assert.equal(r.maxScore, 20);
    assert.equal(r.items.length, 6, "exactly the rubric's items, no bogus ones");
    assert.ok(r.items.every((it) => typeof it.earned === "boolean"));
    assert.equal(r.firstDivergenceLine, 4);
    assert.equal(r.misconception, "M8.1");
    assert.equal(r.strengths.length, 2);
    // Same review twice -> same numbers (consistency is structural, not model-dependent)
    assert.equal(client.normalizeReview(PL_REVIEW, packet).score, r.score);
    // Quiz rubric sums item points directly
    const quiz = client.normalizeReview(
      { items: [{ id: "claim", earned: true }, { id: "definition", earned: true }, { id: "reasoning", earned: false }, { id: "notation", earned: false }] },
      { rubric: h.PluginClass.QUIZ_RUBRIC, maxScore: 10 }
    );
    assert.equal(quiz.score, 6);
    assert.equal(quiz.maxScore, 10);
    // Multi-part short answers: the answer item may be fractional (3 of 5 values right), nothing else
    const partial = client.normalizeReview(
      { items: [{ id: "claim", earned: 0.6, comment: "three of five" }, { id: "definition", earned: 0.5 }, { id: "reasoning", earned: false }, { id: "notation", earned: false }] },
      { rubric: h.PluginClass.QUIZ_RUBRIC, maxScore: 10 }
    );
    assert.equal(partial.score, 2.5, "4 × 0.6 = 2.4 rounds to the half point; the fractional definition item counts as not earned");
    assert.ok(client.reviewMarkdown(partial).includes("◐ 2.5/4"), "partial credit shown on the item");
    const proofPartial = client.normalizeReview({ items: [{ id: "order", earned: 0.9 }] }, { rubric, maxScore: 20 });
    assert.equal(proofPartial.score, 0, "proof rubrics never take fractions");
    const asPoints = client.normalizeReview({ items: [{ id: "claim", earned: 1.6 }] }, { rubric: h.PluginClass.QUIZ_RUBRIC, maxScore: 10 });
    assert.equal(asPoints.score, 1.5, "1.6 of 4 points is read as the fraction 0.4");
    const tooMany = client.normalizeReview({ items: [{ id: "claim", earned: 7 }] }, { rubric: h.PluginClass.QUIZ_RUBRIC, maxScore: 10 });
    assert.equal(tooMany.score, 0, "a value above the item's points is noise");
    assert.throws(() => client.parseReview("Sorry, I cannot grade this."), /no usable review/);
    assert.equal(client.parseReview("```json\n" + JSON.stringify(PL_REVIEW) + "\n```").items.length, 7, "fenced JSON is accepted");
  });

  test("Proof Studio: feedback appears only after commit, grades via one-shot json run with the principles, applies to the checklist and is saved with the attempt", async () => {
    const { h, fake } = await reviewHarness(() => jsonResult(PL_REVIEW));
    const qs = await h.plugin.course.practicePaperQuestions("Practice Final Walkthrough");
    const view = h.createStudioView();
    await view.loadQuestion(qs[0], { fade: "F3" });
    assert.ok(!view.contentEl.querySelector(".qed-review-btn"), "no feedback button before commit (write first)");

    const confPills = view.contentEl.querySelectorAll(".qed-confidence-pill");
    (confPills.find((p) => /solid/i.test(p.textContent)) || confPills[2]).click();
    view.contentEl.querySelector(".qed-blank-editor").setInputValue(
      "Let p >= 1 be arbitrary.\nChoose w = 1^{p+2}(01)^p in L with |w| >= p.\nLet w = xyz with |xy| <= p and |y| >= 1.\nPump down i = 0."
    );
    await view.commitAttempt();
    assert.ok(view.contentEl.querySelector(".qed-review-btn"), "feedback button in the grade phase");

    const review = await view.requestBrainReview();
    assert.ok(review, "review returned");
    assert.equal(fake.calls.length, 1);
    const { args, child, opts } = fake.calls[0];
    assert.equal(args[args.indexOf("--output-format") + 1], "stream-json", "grading streams like the chat; single-JSON mode dies on dead ends");
    assert.ok(args.includes("--no-session-persistence") && !args.includes("--resume"), "grading is one-shot, independent of the chat session");
    assert.equal(args[args.indexOf("--model") + 1], "sonnet", "grading defaults to a fast model");
    assert.equal(args[args.indexOf("--max-turns") + 1], "2", "fast grading is a single turn");
    assert.equal(args[args.indexOf("--tools") + 1], "", "fast grading uses no tools");
    assert.ok(args.includes("--strict-mcp-config") && args.includes("--disable-slash-commands"), "grading sessions load no MCP servers or skills");
    assert.equal(review.depth, "fast");
    assert.equal(opts.cwd, REPO_ROOT);
    const sys = args[args.indexOf("--append-system-prompt") + 1];
    assert.ok(sys.includes("proof idea") && sys.includes("fully correct") && sys.includes("arbitrary"), "fast grading carries the course conventions inline");
    assert.ok(!sys.includes("Grader Insights.md"), "fast grading asks for no file reads");
    assert.ok(sys.includes("identical answers must receive identical marks"));
    // Thorough mode restores the note-reading grader on the same trimmed session
    const thoroughArgs = h.plugin.brainClient.buildGradeArgs("thorough");
    assert.equal(thoroughArgs[thoroughArgs.indexOf("--tools") + 1], "Read,Grep,Glob");
    assert.equal(thoroughArgs[thoroughArgs.indexOf("--max-turns") + 1], "16");
    assert.ok(thoroughArgs.includes("--add-dir") && thoroughArgs.includes("--strict-mcp-config"));
    const thoroughSys = thoroughArgs[thoroughArgs.indexOf("--append-system-prompt") + 1];
    for (const note of h.PluginClass.GRADER_PRINCIPLE_NOTES) assert.ok(thoroughSys.includes(path.join(VAULT_DIR, note)), `thorough grader names ${note} by absolute path`);
    const packet = child.stdin.ended;
    assert.ok(packet.includes("[Rubric] Pumping lemma") || packet.includes("[Rubric]"), "rubric section present");
    for (const id of ["order", "negated-end", "w-choice", "split", "pump-dir", "count-justify"]) assert.ok(packet.includes(`- ${id}:`), `rubric id ${id} in packet`);
    assert.ok(packet.includes("L1: Let p >= 1 be arbitrary.") && packet.includes("L4: Pump down i = 0."), "committed lines in packet");
    assert.ok(packet.includes("[Reference solution]") && packet.includes("fade F3"));
    assert.ok(packet.includes("Practice Final Walkthrough"), "source note named");

    const card = view.contentEl.querySelector(".qed-review-body");
    assert.ok(card, "review card rendered");
    assert.ok(h.renderedMarkdown.some((md) => md.includes("Suggested score: 11/20") && md.includes("First diverging line: **L4**")));
    assert.equal(review.costUsd, 0.42);

    view.contentEl.querySelector(".qed-review-apply").click();
    assert.deepEqual([...view.checkedRubric].sort(), ["order", "split", "w-choice"]);
    assert.equal(view.firstDivergenceLine, 4);
    assert.equal(view.allEquivalent, false);
    assert.equal(view.selectedTrap, "M8.1");
    assert.ok(view.divergenceNote.startsWith("State that"));
    assert.equal(view.canSaveGrade(), true, "applied review satisfies the save guard");
    assert.equal(view.computeScore().score, 11);

    const saved = await view.saveGrade();
    const savedPath = saved && saved.path;
    assert.ok(savedPath && savedPath.startsWith("my-work/attempts/"));
    const note = h.virtualFiles.get(savedPath);
    assert.ok(note.includes("## Math-Brain Review") && note.includes("Suggested score: 11/20"), "review stored with the attempt");
    assert.ok(note.includes("grade of record"));
    for (const p of h.virtualFiles.keys()) assert.ok(!p.startsWith("wiki/"));
  });

  test("grading errors stay in the card; quiz typed answers get a 10-point review after the reveal", async () => {
    const { h, fake } = await reviewHarness((n) =>
      n === 1
        ? { code: 1, stderr: "model overloaded" }
        : jsonResult({ items: [{ id: "claim", earned: true, comment: "Correct." }, { id: "definition", earned: true, comment: "Names BFS levels." }, { id: "reasoning", earned: false, comment: "No argument given." }, { id: "notation", earned: false, comment: "Writes d(v) for d(a,v)." }], firstDivergenceLine: 2, verdict: "Right answer, thin reasoning.", strengths: [], fixes: ["Say why the level equals the distance."], misconception: "", confidence: "medium" })
    );
    const qs = await h.plugin.course.practicePaperQuestions("Practice Final Walkthrough");
    const view = h.createStudioView();
    await view.loadQuestion(qs[0], { fade: "F3" });
    const confPills = view.contentEl.querySelectorAll(".qed-confidence-pill");
    (confPills.find((p) => /shaky/i.test(p.textContent)) || confPills[0]).click();
    view.contentEl.querySelector(".qed-blank-editor").setInputValue("Line one.\nLine two.");
    await view.commitAttempt();
    const r = await view.requestBrainReview();
    assert.equal(r, null);
    assert.match(view.brainReviewError, /exited with code 1/);
    assert.ok(view.contentEl.querySelector(".qed-review .qed-chat-error"), "error shown inside the review card");
    assert.ok(view.contentEl.querySelector(".qed-review-btn"), "button still available for a retry");

    const pool = await h.plugin.quizPool(null);
    const quiz = new h.PluginClass.QuizModal(h.plugin, pool, "Final scope");
    await quiz.open();
    await flushMicrotasks();
    const typed = quiz.contentEl.querySelector(".qed-quiz-typed");
    assert.ok(typed, "typed-answer box offered before reveal");
    assert.ok(!quiz.contentEl.querySelector(".qed-quiz-review"), "no review before reveal");
    typed.setInputValue("The level of v equals d(a, v) because BFS dequeues level k before level k+1.");
    await quiz.revealAnswer();
    assert.ok(quiz.contentEl.querySelector(".qed-quiz-review .qed-review-btn"), "feedback button after reveal");
    const qr = await quiz.requestQuizReview();
    assert.equal(qr.score, 6);
    assert.equal(qr.maxScore, 10);
    const packet = fake.calls[1].child.stdin.ended;
    assert.ok(packet.includes("- claim:") && packet.includes("- notation:") && packet.includes("brain-authored checklist"));
    assert.ok(packet.includes("L1: The level of v equals"));
    assert.ok(h.renderedMarkdown.some((md) => md.includes("Suggested score: 6/10")));
    assert.equal(quiz.asked, 0, "review never marks the card; the student still chooses Got it / Not yet");
    quiz.close();
  });
});

/* ========================================================================
 * 9. Drawings in Math-Brain answers: SVG fences become inline figures
 * ======================================================================== */

describe("Math-Brain drawings", () => {
  function chatHarness(script) {
    const h = createHarness();
    const fake = fakeClaude(script);
    return h.plugin.onload().then(() => {
      const client = h.plugin.brainClient;
      client.spawnImpl = fake.spawn;
      client._resolved = { command: "claude", path: "/fake/bin/claude", env: { PATH: "/fake/bin" } };
      return { h, fake, client };
    });
  }

  const STAR_SVG = '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="60" r="8"/><text x="96" y="40" font-size="14">c</text></svg>';
  const DIRTY_SVG =
    '<svg viewBox="0 0 10 10" onload="alert(1)"><script>alert(2)</script><a href="https://evil.example/x"><rect width="5" height="5" onclick="x()"/></a><image href="http://evil.example/p.png"/><use href="#ok"/><foreignObject><div>hi</div></foreignObject><style>@import url(x); .a{fill:red}</style></svg>';

  test("a drawing whose root tag came out as <parameter name=\"svg\"> is repaired and rendered as a figure, in the chat and in the saved note", () => {
    const h = createHarness();
    const { repairSvgRoot, sanitizeSvgMarkup, inlineSvgFences, mountSvgFigures } = h.PluginClass;
    // The shape of the failure seen in the chat on 2026-12-22: the opening tag written as a tool parameter.
    const slipped =
      '<parameter name="svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 330" font-family="sans-serif" font-size="15">\n  <rect width="640" height="330" fill="#fdfbf5"/>\n  <text x="30" y="24" fill="#222" font-weight="bold">Level k-1</text>\n</svg>';
    assert.ok(repairSvgRoot(slipped).startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 330"'));
    const clean = sanitizeSvgMarkup(slipped);
    assert.ok(clean.startsWith("<svg ") && clean.endsWith("</svg>") && clean.includes("Level k-1"), "the repaired drawing survives sanitising");
    // A matching </parameter> close is repaired too; a well-formed drawing passes through untouched.
    const closedSlip = sanitizeSvgMarkup(slipped.replace("</svg>", "</parameter>"));
    assert.ok(closedSlip.endsWith("</svg>") && !closedSlip.includes("parameter"));
    const good = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle r="4"/></svg>';
    assert.equal(repairSvgRoot(good), good);
    // Any other root tag carrying the SVG namespace is renamed as well.
    assert.equal(
      repairSvgRoot('<drawing xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><g/></drawing>'),
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><g/></svg>'
    );
    // Prose that merely mentions such a tag is still not a drawing.
    assert.equal(sanitizeSvgMarkup('Set <parameter name="svg"> in the config.'), "");
    // End to end: the fence mounts as a figure in the bubble and inlines as SVG in the saved note.
    const md = `Levels:\n\n\`\`\`svg\n${slipped}\n\`\`\`\n`;
    const container = globalThis.createDiv();
    assert.equal(mountSvgFigures(container, md), 1, "the fence mounts as a figure");
    assert.ok(container.querySelector(".qed-chat-figure"));
    const inlined = inlineSvgFences(md);
    assert.ok(inlined.includes('<div class="qed-figure"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 330"'));
    assert.ok(!inlined.includes("parameter"));
  });

  test("a picture pasted into the box shows as a chip, goes to Claude Code as an image block over stream-json input, is saved under the work folder and shows in the bubble", async () => {
    const { h, fake } = await chatHarness(() => ({
      events: streamedAnswer("sess-pic", "Yes: every tree edge joins consecutive levels, see [[Breadth-First Search]]."),
    }));
    const view = h.createChatView();
    await h.plugin.brainClient.checkSetup();
    await view.drawChat();
    for (let i = 0; i < 4; i++) await flushMicrotasks();
    const box = view.contentEl.querySelector(".qed-chat-input");
    const pngBytes = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 73, 72, 68, 82]);
    const file = {
      name: "tree.png",
      type: "image/png",
      async arrayBuffer() {
        return pngBytes.buffer.slice(0);
      },
    };

    // Plain text on the clipboard is left to the browser; an image is taken over.
    assert.equal(box.dispatchEvent({ type: "paste", clipboardData: { items: [{ kind: "string", type: "text/plain", getAsFile: () => null }] } }), true);
    assert.equal(
      box.dispatchEvent({ type: "paste", clipboardData: { items: [{ kind: "file", type: "image/png", getAsFile: () => file }] } }),
      false,
      "the paste is consumed so no file name lands in the box"
    );
    for (let i = 0; i < 6; i++) await flushMicrotasks();
    assert.equal(view.attachments.length, 1);
    const chip = view.contentEl.querySelector(".qed-chat-attachment");
    assert.ok(chip, "a chip appears above the box");
    assert.ok(chip.querySelector("img").getAttribute("src").startsWith("data:image/png;base64,"), "with a thumbnail");
    assert.equal(chip.querySelector(".qed-chat-attachment-name").textContent, "tree.png");
    assert.equal(view.contentEl.querySelector(".qed-chat-input"), box, "the box is not redrawn, so focus and typed text stay");
    chip.querySelector(".qed-chat-attachment-remove").click();
    assert.equal(view.attachments.length, 0);
    assert.ok(view.contentEl.querySelector(".qed-chat-attachments").hasClass("is-empty"));
    assert.equal(await view.addImages([file]), 1);

    view.setDraft("Is this a valid BFS tree?");
    assert.ok(await view.submit());
    assert.ok(await settleChat(view), "turn must finish");

    const { args, child } = fake.calls[0];
    assert.equal(args[args.indexOf("--input-format") + 1], "stream-json", "pictures need streaming input");
    assert.equal(args[args.indexOf("--output-format") + 1], "stream-json");
    assert.ok(args.includes("--include-partial-messages") && args[args.indexOf("--tools") + 1] === "Read,Grep,Glob", "the rest of the turn is unchanged");
    const packet = JSON.parse(child.stdin.ended.trim());
    assert.equal(packet.type, "user");
    assert.equal(packet.message.role, "user");
    const [words, picture, ...rest] = packet.message.content;
    assert.equal(rest.length, 0);
    assert.equal(words.type, "text");
    assert.ok(words.text.startsWith("Is this a valid BFS tree?"), "the student's words come first");
    assert.ok(/A picture is attached/.test(words.text), "the model is told to look at it");
    assert.deepEqual(picture, { type: "image", source: { type: "base64", media_type: "image/png", data: Buffer.from(pngBytes).toString("base64") } });

    const msgs = h.plugin.data.chat.messages;
    assert.equal(msgs.length, 2);
    assert.equal(msgs[0].images.length, 1);
    assert.match(msgs[0].images[0].path, /^my-work\/chats\/pictures\/\d{4}-\d{2}-\d{2}-\d{4}-tree\.png$/);
    assert.ok(h.app.vault.getAbstractFileByPath(msgs[0].images[0].path), "the picture is a vault file");
    assert.ok(!JSON.stringify(h.plugin.data.chat).includes(Buffer.from(pngBytes).toString("base64")), "data.json keeps the path, not the bytes");
    assert.equal(view.attachments.length, 0, "the strip is cleared once sent");

    const bubble = view.contentEl.querySelector(".qed-chat-msg.is-user");
    const img = bubble.querySelector("img.qed-chat-picture");
    assert.ok(img, "the sent picture shows in the bubble");
    assert.equal(img.getAttribute("src"), `app://${msgs[0].images[0].path}`);
    assert.ok(img.hasClass("qed-zoomable"), "click to enlarge");
    assert.ok(bubble.textContent.includes("Is this a valid BFS tree?"));
  });

  test("a picture alone can be sent, a words-only turn still goes in as plain text, unsupported files and a fifth picture are refused with a notice, and the saved chat embeds the picture", async () => {
    const { h, fake } = await chatHarness(() => ({ events: streamedAnswer("sess-pic2", "I see a graph on five vertices.") }));
    const view = h.createChatView();
    await view.drawChat();
    h.notices.length = 0;
    const mk = (name, type) => ({
      name,
      type,
      async arrayBuffer() {
        return Uint8Array.from([1, 2, 3]).buffer;
      },
    });
    assert.equal(await view.addImages([mk("notes.pdf", "application/pdf"), mk("vector.svg", "image/svg+xml")]), 0);
    assert.equal(h.notices.filter((n) => /Only PNG, JPEG, GIF or WebP/.test(n.message)).length, 2);
    assert.equal(
      await view.addImages([mk("a.png", "image/png"), mk("b.jpg", "image/jpeg"), mk("c.webp", "image/webp"), mk("d.gif", "image/gif"), mk("e.png", "image/png")]),
      4,
      "four pictures per message"
    );
    assert.ok(h.notices.some((n) => /Up to 4 pictures/.test(n.message)));
    assert.equal(view.attachments.map((im) => im.name).join(","), "a.png,b.jpg,c.webp,d.gif");
    view.removeImage(1);
    view.removeImage(1);
    view.removeImage(1);
    assert.equal(view.attachments.length, 1);

    assert.ok(await view.submit(), "no words needed when a picture is attached");
    assert.ok(await settleChat(view));
    const packet = JSON.parse(fake.calls[0].child.stdin.ended.trim());
    assert.ok(/sent a picture without a message/.test(packet.message.content[0].text));
    assert.equal(packet.message.content.filter((b) => b.type === "image").length, 1);
    assert.equal(packet.message.content[1].source.media_type, "image/png");
    assert.equal(h.plugin.data.chat.messages[0].text, "");

    assert.ok(await view.submit("and now words only"));
    assert.ok(await settleChat(view));
    const second = fake.calls[1];
    assert.ok(!second.args.includes("--input-format"), "a words-only turn keeps plain text input");
    assert.ok(second.child.stdin.ended.startsWith("and now words only"));
    assert.ok(second.args.includes("--resume"), "and resumes the same session");

    const saved = await view.saveTranscript();
    const note = String(h.virtualFiles.get(saved));
    const picPath = h.plugin.data.chat.messages[0].images[0].path;
    assert.ok(note.includes(`> [!question] You\n> ![[${picPath}]]`), "the saved note embeds the picture in the question callout");
    assert.ok(note.includes("> [!question] You\n> and now words only"));
  });

  test("sanitizeSvgMarkup keeps shapes and drops scripts, handlers, external links and embeds; fences are found and inlined", () => {
    const h = createHarness();
    const { sanitizeSvgMarkup, svgFenceBlocks, inlineSvgFences } = h.PluginClass;
    const clean = sanitizeSvgMarkup(DIRTY_SVG);
    assert.ok(clean.startsWith("<svg") && clean.endsWith("</svg>"));
    assert.ok(clean.includes("<rect") && clean.includes(".a{fill:red}"), "shapes and plain styles survive");
    for (const bad of ["<script", "onload", "onclick", "evil.example", "<image", "<use", "foreignObject", "@import", "url("]) {
      assert.ok(!clean.includes(bad), `sanitized SVG must not contain ${bad}`);
    }
    assert.equal(sanitizeSvgMarkup("no drawing here"), "");
    assert.ok(sanitizeSvgMarkup('<svg viewBox="0 0 1 1"></svg>').includes('xmlns="http://www.w3.org/2000/svg"'), "namespace added when missing");

    const md = "Here:\n\n```svg\n" + STAR_SVG + "\n```\n\nand an unfinished one:\n\n```svg\n<svg viewBox";
    assert.equal(svgFenceBlocks(md).length, 1, "only complete fences count");
    const inlined = inlineSvgFences(md);
    assert.ok(inlined.includes('<div class="qed-figure"><svg') && !inlined.includes("```svg\n<svg viewBox=\"0 0 200"), "complete fence inlined, unfinished one left alone");
  });

  test("an answer with an ```svg fence shows a figure in the bubble, the prompt forbids ASCII art, and the saved note inlines the drawing", async () => {
    const h = createHarness();
    const fake = fakeClaude(() => ({
      events: streamedAnswer("sess-svg", "The star $K_{1,4}$:\n\n```svg\n" + STAR_SVG + "\n```\n\nThe leaves are independent. See [[Graphs]]."),
    }));
    await h.plugin.onload();
    const client = h.plugin.brainClient;
    client.spawnImpl = fake.spawn;
    client._resolved = { command: "claude", path: "/fake/bin/claude", env: {} };
    const view = h.createChatView();
    await view.drawChat();
    await view.submit("Show me a pictorial example of an independent set.");
    assert.ok(await settleChat(view));

    const sys = fake.calls[0].args[fake.calls[0].args.indexOf("--append-system-prompt") + 1];
    assert.ok(sys.includes("Never draw with ASCII") && sys.includes("_attachments/infographics/") && sys.includes("```svg"), "prompt asks for SVG, not text art");
    const sent = fake.calls[0].child.stdin.ended;
    assert.ok(sent.includes("Never use ASCII") && sent.includes("```svg"), "a picture request carries a per-turn reminder (resumed sessions may have drawn ASCII before)");
    assert.ok(h.PluginClass.MathBrainClient.wantsPicture("show me a graphical example of isomorphism"));
    assert.ok(!h.PluginClass.MathBrainClient.wantsPicture("what is a BFS tree?"), "plain questions get no reminder");

    const fig = view.contentEl.querySelector(".qed-chat-msg.is-assistant .qed-chat-figure");
    assert.ok(fig, "figure mounted in the assistant bubble");
    assert.ok(String(fig.innerHTML || fig.textContent).includes("<svg") || fig.children.length > 0, "figure holds the SVG");
    assert.ok(view.contentEl.querySelector(".qed-chat-msg.is-assistant a.internal-link"), "wikilink still clickable after mounting");

    const saved = await view.saveTranscript();
    const note = h.virtualFiles.get(saved);
    assert.ok(note.includes('<div class="qed-figure"><svg') && !note.includes("```svg"), "saved note carries inline SVG for reading view");
  });

  test("a drawing still streaming shows an animated placeholder, is not re-rendered while only the SVG grows, and the figure takes its place when the fence closes", async () => {
    const h = createHarness();
    const fake = fakeClaude(() => ({ events: [], code: 0 }));
    await h.plugin.onload();
    const client = h.plugin.brainClient;
    client.spawnImpl = fake.spawn;
    client._resolved = { command: "claude", path: "/fake/bin/claude", env: {} };
    const { openSvgFenceStart } = h.PluginClass;

    // The detector: only an unclosed ```svg fence counts, wherever it starts.
    assert.equal(openSvgFenceStart("plain text"), -1);
    assert.equal(openSvgFenceStart("Here:\n\n```svg\n<svg viewBox"), 7);
    assert.equal(openSvgFenceStart("```js\nx\n```\n```svg\n<svg"), 12, "a closed fence before it does not confuse the count");
    assert.equal(openSvgFenceStart("```svg\n<svg/>\n```\nafter"), -1, "closed svg fence");
    assert.equal(openSvgFenceStart("```python\nprint(1)"), -1, "an open non-svg fence is left to the renderer");
    assert.equal(openSvgFenceStart("```js\n```svg\n<svg"), -1, "a ```svg line inside an open js fence is content");
    assert.equal(openSvgFenceStart("```svg"), 0, "the opener alone, before its newline, already counts");

    const view = h.createChatView();
    await view.drawChat();
    await view.submit("Draw $K_4$ for me.");
    assert.ok(view.busy && view._liveBubble, "turn in flight with a live bubble");
    const body = view._liveBubble.querySelector(".qed-chat-body");
    const microtasks = async () => {
      for (let i = 0; i < 8; i++) await Promise.resolve();
    };
    const fireTimers = () => {
      for (const tm of [...h.pendingTimeouts.values()]) {
        h.pendingTimeouts.delete(tm.id);
        tm.fn();
      }
    };

    const partial = "Here is $K_4$:\n\n```svg\n<svg viewBox=\"0 0 100 100\"><circle cx=\"10\" cy=\"10\" r=\"5\"/>";
    await view._renderAssistant(body, partial, true);
    assert.equal(h.renderedMarkdown.at(-1), "Here is $K_4$:", "only the text before the open fence goes to the renderer");
    const card = body.querySelector(".qed-chat-drawing.is-live");
    assert.ok(card, "a placeholder card stands where the drawing will be");
    assert.ok(card.querySelector(".qed-chat-drawing-sketch"), "with the sketch the CSS animates");
    assert.equal(card.querySelector(".qed-chat-drawing-icon").dataset.icon, "pencil");
    assert.match(card.textContent, /Drawing the figure/);
    assert.equal(card.getAttribute("role"), "status");
    assert.ok(!body.querySelector(".qed-chat-figure") && !card.hasClass("qed-zoomable"), "the placeholder is not a lightbox target");

    // More SVG arrives: the visible part is unchanged, so the bubble is left alone and the animation never restarts.
    const rendersBefore = h.renderedMarkdown.length;
    view.liveText = partial + "<circle cx=\"50\" cy=\"50\" r=\"5\"/>";
    view._scheduleLiveRender();
    fireTimers();
    await microtasks();
    assert.equal(h.renderedMarkdown.length, rendersBefore, "no re-render while only the drawing grows");
    assert.equal(body.querySelector(".qed-chat-drawing"), card, "the same placeholder element is kept");

    // The fence closes and the answer continues: the figure is mounted in its place, the placeholder is gone.
    view.liveText += "</svg>\n```\n\nEvery pair of vertices is adjacent.";
    view._scheduleLiveRender();
    fireTimers();
    await microtasks();
    assert.ok(!body.querySelector(".qed-chat-drawing"), "placeholder removed");
    assert.ok(body.querySelector(".qed-chat-figure"), "figure mounted");
    assert.ok(h.renderedMarkdown.at(-1).includes("Every pair of vertices is adjacent."), "the whole answer is rendered again");

    // Stopped mid-drawing: the stored bubble shows a quiet cut-off card, not the raw XML and not the animation.
    view.liveText = partial;
    view.stopTurn();
    await flushMicrotasks();
    const cut = view.contentEl.querySelector(".qed-chat-msg.is-assistant .qed-chat-drawing.is-cut");
    assert.ok(cut, "cut-off card on the partial answer");
    assert.match(cut.textContent, /cut off/);
    assert.equal(cut.querySelector(".qed-chat-drawing-icon").dataset.icon, "pencil-off");
    assert.ok(!view.contentEl.querySelector(".qed-chat-drawing.is-live"));
    assert.ok(!h.renderedMarkdown.at(-1).includes("<svg"), "raw SVG never reaches the renderer");
    await settleChat(view);
  });

  test("math still open at the tail is held back while streaming, a finished answer is never cut, and every render swaps in whole", async () => {
    const h = createHarness();
    const fake = fakeClaude(() => ({ events: [], code: 0 }));
    await h.plugin.onload();
    const client = h.plugin.brainClient;
    client.spawnImpl = fake.spawn;
    client._resolved = { command: "claude", path: "/fake/bin/claude", env: {} };
    const { openMathStart, trimDanglingTail } = h.PluginClass;

    assert.equal(openMathStart("Count: ones $= p + k \\ge"), 12);
    assert.equal(openMathStart("Count: $p+1$ zeros"), -1);
    assert.equal(openMathStart("so $$\\sum_{i} x_i"), 3);
    assert.equal(openMathStart("a $$x$$ b"), -1);
    assert.equal(openMathStart("see \\(d(a,v)"), 4);
    assert.equal(openMathStart("\\(x\\) and \\[y"), 10);
    assert.equal(openMathStart("costs \\$5 now"), -1, "an escaped dollar is text");
    assert.equal(openMathStart("`$HOME` is set"), -1, "inline code is skipped");
    assert.equal(openMathStart("```sh\necho $PATH\n```\nok"), -1, "code fences are skipped");
    assert.equal(openMathStart("x $"), 2, "an opener that has just arrived counts");
    assert.equal(openMathStart("$a " + "b".repeat(300)), -1, "a dollar that ran on for 300 characters is not math");
    assert.equal(openMathStart("$a\n\nnext paragraph"), -1, "inline math never crosses a blank line");
    assert.equal(trimDanglingTail("Rubric:\n\n| a | b |\n|---|---|\n| "), "Rubric:\n\n| a | b |\n|---|---|");
    assert.equal(trimDanglingTail("Steps:\n\n1. "), "Steps:");
    assert.equal(trimDanglingTail("Count: ones "), "Count: ones");
    const { holdOpenTableRow } = h.PluginClass;
    assert.equal(holdOpenTableRow("T:\n\n| a | b |\n|---|---|\n| c | d"), "T:\n\n| a | b |\n|---|---|", "open row held, delimiter kept");
    assert.equal(holdOpenTableRow("T:\n\n| a | b |"), "T:", "a header without its delimiter row is held");
    assert.equal(holdOpenTableRow("T:\n\n| a | b |\n|---|--"), "T:", "header and half delimiter are held together");
    assert.equal(holdOpenTableRow("T:\n\n| a | b |\n|---|---|"), "T:\n\n| a | b |\n|---|---|", "header plus delimiter shows");
    assert.equal(holdOpenTableRow("|w| = p + 1 by construction.\nNext line."), "|w| = p + 1 by construction.\nNext line.", "a prose line starting with a bar is only held while it is the last line");

    const view = h.createChatView();
    await view.drawChat();
    await view.submit("count the ones");
    const body = view._liveBubble.querySelector(".qed-chat-body");

    await view._renderAssistant(body, "Count: ones $= p + k \\ge", true);
    assert.equal(h.renderedMarkdown.at(-1), "Count: ones", "the open math is held back");
    const renders = h.renderedMarkdown.length;
    await view._renderAssistant(body, "Count: ones $= p + k \\ge p + 1", true);
    assert.equal(h.renderedMarkdown.length, renders, "still held: nothing re-rendered while the TeX grows");
    await view._renderAssistant(body, "Count: ones $= p + k \\ge p + 1$, zeros", true);
    assert.equal(h.renderedMarkdown.at(-1), "Count: ones $= p + k \\ge p + 1$, zeros", "closed math renders with the text after it");
    await view._renderAssistant(body, "Rubric:\n\n| Component | Points |\n|---|---|\n| $|w|", true);
    assert.equal(h.renderedMarkdown.at(-1), "Rubric:\n\n| Component | Points |\n|---|---|", "no half table row while its math is open");
    await view._renderAssistant(body, "Rubric:\n\n| Component | Points |", true);
    assert.equal(h.renderedMarkdown.at(-1), "Rubric:", "a header line waits for its delimiter row so it never shows as plain text");
    await view._renderAssistant(body, "Rubric:\n\n| Component | Points |\n|---|---|\n| $w$ shown in $L_B$ | 4", true);
    assert.equal(h.renderedMarkdown.at(-1), "Rubric:\n\n| Component | Points |\n|---|---|", "a row waits for its closing pipe so columns do not jump");
    await view._renderAssistant(body, "Rubric:\n\n| Component | Points |\n|---|---|\n| $w$ shown in $L_B$ | 4 |", true);
    assert.ok(h.renderedMarkdown.at(-1).endsWith("| $w$ shown in $L_B$ | 4 |"), "the whole row appears at once");
    await view._renderAssistant(body, "Total: $5", false);
    assert.equal(h.renderedMarkdown.at(-1), "Total: $5", "a finished answer is never cut");
    await view._renderAssistant(body, "| a | b |\n|---|---|\n| c | d", false);
    assert.equal(h.renderedMarkdown.at(-1), "| a | b |\n|---|---|\n| c | d", "nor is a finished answer's last row");

    const swap = view._renderAssistant(body, "Second answer $x$", true);
    assert.ok(body.textContent.includes("| c | d"), "the old content stays on screen while the new one renders");
    assert.ok(body.querySelector(".qed-chat-stage.is-staging"), "the new content builds in a hidden stage");
    await swap;
    assert.ok(!body.querySelector(".is-staging"), "stage revealed");
    assert.equal(body.children.length, 1, "old content gone");
    assert.ok(body.textContent.includes("Second answer") && !body.textContent.includes("| c | d"));

    view.stopTurn();
    await settleChat(view);
  });
});

/* ========================================================================
 * 10. Micro-drill answer boxes: typed answers graded in place
 * ======================================================================== */

describe("Micro-drill feedback", () => {
  const D1_REVIEW = {
    items: [
      { id: "order", earned: true, comment: "L1 states the run rule." },
      { id: "negated-end", earned: false, comment: "No conclusion drawn." },
      { id: "w-choice", earned: true, comment: "L2 counts $p+1$ copies of $11$." },
      { id: "split", earned: false, comment: "Boundary check missing." },
      { id: "pump-dir", earned: false, comment: "Not addressed." },
      { id: "count-justify", earned: true, comment: "L3 justifies the count in a sentence." },
    ],
    firstDivergenceLine: 2,
    verdict: "Counts right, boundary unchecked.",
    strengths: ["Run rule"],
    fixes: ["Inspect the two symbols where the blocks meet."],
    misconception: "",
    confidence: "high",
  };

  function drillsDom() {
    const container = new El("div");
    container.createEl("h3", { text: "D1. Counting overlapping substrings cleanly" });
    return container;
  }

  test("each drill heading gets an answer box; drafts persist, feedback grades against the drill's rubric and focus, and the review survives a re-render", async () => {
    const h = createHarness();
    const fake = fakeClaude(() => ({ events: [{ type: "result", subtype: "success", is_error: false, result: JSON.stringify(D1_REVIEW), total_cost_usd: 0.3 }] }));
    await h.plugin.onload();
    const client = h.plugin.brainClient;
    client.spawnImpl = fake.spawn;
    client._resolved = { command: "claude", path: "/fake/bin/claude", env: {} };
    const drillsFile = h.getFile("Final Exam Micro-Drills");
    assert.ok(drillsFile);

    const dom = drillsDom();
    for (const pp of h.postProcessors) pp(dom, { sourcePath: drillsFile.path, frontmatter: { type: "exam" } });
    const panel = dom.querySelector(".qed-drill-feedback");
    assert.ok(panel, "answer panel rendered under the drill heading");
    assert.ok(dom.querySelector("h3 .qed-inline-prove"), "Prove button kept");
    const box = panel.querySelector(".qed-drill-answer");
    assert.ok(box, "textarea present");
    const btn = panel.querySelector(".qed-drill-feedback-btn");
    assert.ok(btn && !btn.disabled, "feedback button enabled on desktop");

    // Empty answer -> notice, no spawn
    await h.plugin.requestDrillReview(1, panel);
    assert.equal(fake.calls.length, 0);
    assert.ok(h.notices.some((n) => /Type your answer to D1/.test(typeof n === "string" ? n : n && n.message)));

    box.setInputValue("A run of m identical symbols holds m-1 overlapping pairs.\nSo 1^{p+2} has p+1 copies of 11 and (01)^p has p copies of 01.\nDeleting k ones leaves p+1-k <= p copies, as a sentence.");
    assert.equal(h.plugin.data.drillWork["MD-D1"].draft.split("\n").length, 3, "draft persisted in data");

    const review = await h.plugin.requestDrillReview(1, panel);
    assert.ok(review, "review returned");
    assert.equal(fake.calls.length, 1);
    const { args, child } = fake.calls[0];
    assert.equal(args[args.indexOf("--output-format") + 1], "stream-json");
    const packet = child.stdin.ended;
    assert.ok(packet.includes("MD-D1") && packet.includes("Counting overlapping substrings cleanly"));
    assert.ok(packet.includes(path.join(VAULT_DIR, "wiki/exams/Final Exam Micro-Drills.md")), "source note given as an absolute path");
    const sysPrompt = args[args.indexOf("--append-system-prompt") + 1];
    assert.ok(sysPrompt.includes("Course grading conventions"), "fast grading inlines the conventions");
    assert.ok(packet.includes("How many copies of $11$ appear in $1^m$"), "drill prompt in packet");
    assert.ok(packet.includes("Review focus: overlapping-substrings"), "drill focus in packet");
    assert.ok(packet.includes("- count-justify:") && packet.includes("- w-choice:"), "pumping-lemma rubric ids in packet");
    assert.ok(packet.includes("L1: A run of m identical symbols"), "typed lines in packet");
    const expected = callRubricScore(h.PluginClass.computeRubricScore, "pumping-lemma", ["order", "w-choice", "count-justify"], 10);
    assert.equal(review.score, expected.score, "score recomputed from earned ids at the drill's 10-point scale");
    assert.equal(review.maxScore, 10);
    assert.equal(h.plugin.data.drillWork["MD-D1"].review.score, review.score, "review stored");
    assert.ok(panel.querySelector(".qed-drill-review"), "review card rendered under the drill");
    assert.ok(h.renderedMarkdown.some((md) => md.includes(`Suggested score: ${review.score}/10`)));
    assert.ok(panel.querySelector(".qed-drill-status").textContent.includes(`Math-Brain: ${review.score}/10`));

    // Re-render (Obsidian re-runs post-processors) restores the draft and review
    const dom2 = drillsDom();
    for (const pp of h.postProcessors) pp(dom2, { sourcePath: drillsFile.path, frontmatter: { type: "exam" } });
    assert.ok(dom2.querySelector(".qed-drill-answer").value.startsWith("A run of m"), "draft restored");
    assert.ok(dom2.querySelector(".qed-drill-review"), "review restored");
    assert.deepEqual(Object.keys(h.plugin.data.skills || {}), [], "drill feedback never touches skill readiness");

    dom2.querySelector(".qed-drill-clear").click();
    assert.equal(h.plugin.data.drillWork["MD-D1"].draft, "");
    assert.equal(h.plugin.data.drillWork["MD-D1"].review, null);
    for (const p of h.virtualFiles.keys()) assert.ok(!p.startsWith("wiki/"), "the drills note is never modified");
  });
});

/* ========================================================================
 * 11. Figure lightbox: click a drawing to view it full-screen and zoom
 * ======================================================================== */

describe("Figure lightbox", () => {
  test("clicking a mounted drawing opens a full-screen modal with zoom in/out, wheel zoom, reset and clamped scale", async () => {
    const h = createHarness();
    const svg = '<svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>';
    const fake = fakeClaude(() => ({ events: streamedAnswer("sess-lb", "Look:\n\n```svg\n" + svg + "\n```\n") }));
    await h.plugin.onload();
    h.plugin.brainClient.spawnImpl = fake.spawn;
    h.plugin.brainClient._resolved = { command: "claude", path: "/fake/bin/claude", env: {} };
    const view = h.createChatView();
    await view.drawChat();
    await view.submit("draw a rectangle");
    assert.ok(await settleChat(view));

    const fig = view.contentEl.querySelector(".qed-chat-figure");
    assert.ok(fig, "figure mounted");
    assert.ok(hasClassShim(fig, "qed-zoomable"), "figure marked zoomable");
    const before = h.openedModals.length;
    fig.click();
    assert.equal(h.openedModals.length, before + 1, "click opens a modal");
    const lb = h.openedModals.at(-1);
    assert.ok(lb instanceof h.PluginClass.FigureLightbox);
    assert.ok(hasClassShim(lb.modalEl, "qed-lightbox"), "modal styled full-screen");
    assert.ok(lb.contentEl.querySelector(".qed-lightbox-stage"), "stage rendered");
    assert.equal(lb.contentEl.querySelector(".qed-lightbox-pct").textContent.trim(), "100%");

    lb.contentEl.querySelector(".qed-lightbox-in").click();
    assert.equal(lb.scale, 1.25);
    assert.equal(lb.contentEl.querySelector(".qed-lightbox-pct").textContent.trim(), "125%");
    lb.contentEl.querySelector(".qed-lightbox-out").click();
    assert.ok(Math.abs(lb.scale - 1) < 1e-9);

    for (let i = 0; i < 40; i++) lb.zoomBy(2);
    assert.equal(lb.scale, h.PluginClass.FigureLightbox.MAX, "zoom clamped at the maximum");
    for (let i = 0; i < 40; i++) lb.zoomBy(0.5);
    assert.equal(lb.scale, h.PluginClass.FigureLightbox.MIN, "zoom clamped at the minimum");

    lb.contentEl.querySelector(".qed-lightbox-reset").click();
    assert.equal(lb.scale, 1);
    assert.equal(lb.tx, 0);

    // Wheel up zooms in, wheel down zooms out
    const stage = lb.contentEl.querySelector(".qed-lightbox-stage");
    for (const fn of stage.listeners.wheel || []) fn({ deltaY: -100, preventDefault() {} });
    assert.ok(lb.scale > 1, "wheel up zooms in");
    for (const fn of stage.listeners.wheel || []) fn({ deltaY: 100, preventDefault() {} });
    assert.ok(Math.abs(lb.scale - 1) < 1e-9, "wheel down zooms back out");

    lb.contentEl.querySelector(".qed-lightbox-close").click();
    assert.equal(lb.isOpen, false, "close button closes the modal");
  });
});

function hasClassShim(el, cls) {
  if (!el) return false;
  if (el.classes && typeof el.classes.has === "function") return el.classes.has(cls);
  if (el.classList && typeof el.classList.contains === "function") return el.classList.contains(cls);
  return String(el.className || "").split(/\s+/).includes(cls);
}

/* ========================================================================
 * 12. Note cards: links from answers open a reading card, metadata in a drawer
 * ======================================================================== */

describe("Note cards", () => {
  test("a card renders the note body without frontmatter or duplicate title, with hero, drawer metadata, contents, in-card navigation and history", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const l18 = h.getFile("L18 Graph Traversals");
    const view = h.createReaderView();
    assert.ok(await view.showNote(l18));

    assert.equal(view.getState().path, l18.path);
    assert.equal(view.getDisplayText(), "L18 Graph Traversals");
    assert.equal(view.contentEl.querySelector(".qed-reader-title").textContent.trim(), "L18 Graph Traversals");
    assert.equal(view.contentEl.querySelector(".qed-reader-kicker"), null, "no eyebrow above the title");
    const facts = view.contentEl.querySelector(".qed-reader-facts").textContent;
    assert.ok(/^Lecture/.test(facts) && /Module \d/.test(facts), `facts line under the title shows type and module: ${facts}`);
    assert.equal(view.contentEl.querySelector(".qed-reader-back").dataset.icon, "arrow-left", "nav uses drawn icons, not glyphs");
    assert.ok(view.contentEl.querySelector(".qed-reader-badge.is-lecture"), "type badge");

    const rendered = h.renderedMarkdown.at(-1);
    assert.ok(!rendered.startsWith("---"), "frontmatter never rendered");
    assert.ok(!/^#\s+L18 Graph Traversals/m.test(rendered), "duplicate H1 dropped");
    assert.ok(rendered.includes("BFS") || rendered.includes("breadth"), "body rendered");

    const drawer = view.contentEl.querySelector(".qed-reader-drawer");
    assert.ok(drawer && !hasClassShim(drawer, "is-open"), "drawer closed by default");
    const labels = [...drawer.querySelectorAll(".qed-reader-meta-label")].map((l) => l.textContent.trim());
    for (const want of ["Type", "Module", "Rosen", "Updated", "Tags", "Related"]) assert.ok(labels.includes(want), `drawer lists ${want}`);
    assert.ok(drawer.querySelectorAll(".qed-reader-tag").length > 0, "tags as chips, domain/ tag dropped");
    assert.ok(![...drawer.querySelectorAll(".qed-reader-tag")].some((t) => t.textContent.startsWith("domain/")));
    assert.ok(drawer.querySelectorAll(".qed-reader-toc-item").length >= 3, "table of contents from headings");

    view.contentEl.querySelector(".qed-reader-info").click();
    assert.ok(hasClassShim(view.contentEl.querySelector(".qed-reader-drawer"), "is-open"), "Info toggles the drawer");
    assert.equal(view.contentEl.querySelector(".qed-reader-info").getAttribute("aria-expanded"), "true");

    // Follow an in-body wikilink: stays in the card, history works
    const link = view.contentEl.querySelector(".qed-reader-body a.internal-link");
    assert.ok(link, "body has internal links");
    const targetName = link.getAttribute("data-href");
    const before = h.openedLinks.length;
    link.click();
    await flushMicrotasks();
    assert.notEqual(view.path, l18.path, "navigated inside the card");
    assert.equal(h.openedLinks.length, before, "no editor tab opened");
    assert.equal(view.getDisplayText(), h.getFile(targetName).basename);
    assert.ok(!view.contentEl.querySelector(".qed-reader-back").disabled, "Back enabled");
    await view.goBack();
    assert.equal(view.path, l18.path, "Back returns to the first note");
    await view.goForward();
    assert.notEqual(view.path, l18.path, "Forward re-applies");

    // Cmd-click goes to the editor
    const link2 = view.contentEl.querySelector(".qed-reader-body a.internal-link");
    for (const fn of link2.listeners.click || []) fn({ metaKey: true, preventDefault() {} });
    await flushMicrotasks();
    assert.equal(h.openedLinks.length, before + 1, "Cmd-click opens the editor");

    const { bodyMarkdown } = h.PluginClass.QedReaderView;
    assert.equal(bodyMarkdown("---\ntitle: X\n---\n\n# X\n\nBody", "X"), "Body");
    assert.equal(bodyMarkdown("# Other\n\nBody", "X"), "# Other\n\nBody");
  });

  test("a wikilink in a Math-Brain answer opens the note card (reusing one card); Cmd-click and the editor setting use the editor", async () => {
    const h = createHarness();
    const fake = fakeClaude(() => ({ events: streamedAnswer("sess-card", "See [[Breadth-First Search]] and [[Graphs]].") }));
    await h.plugin.onload();
    h.plugin.brainClient.spawnImpl = fake.spawn;
    h.plugin.brainClient._resolved = { command: "claude", path: "/fake/bin/claude", env: {} };
    const ws = h.app.workspace;
    const leaves = [];
    const origGetLeaf = ws.getLeaf;
    ws.getLeaf = (...a) => {
      const l = origGetLeaf.apply(ws, a);
      leaves.push(l);
      return l;
    };

    const view = h.createChatView();
    await view.drawChat();
    await view.submit("what is a BFS tree?");
    assert.ok(await settleChat(view));
    const links = view.contentEl.querySelectorAll(".qed-chat-msg.is-assistant a.internal-link");
    assert.equal(links.length, 2);

    const before = h.openedLinks.length;
    links[0].click();
    await flushMicrotasks();
    assert.equal(h.openedLinks.length, before, "plain click does not open an editor tab");
    assert.equal(leaves.length, 1, "a tab leaf was requested for the card");
    assert.equal(leaves[0].viewState.type, "qed-reader");
    assert.equal(leaves[0].viewState.state.path, h.getFile("Breadth-First Search").path);

    // An existing card is reused
    const reader = h.createReaderView();
    await reader.showNote(h.getFile("Graphs"));
    links[0].click();
    await flushMicrotasks();
    assert.equal(leaves.length, 1, "no second leaf");
    assert.equal(reader.path, h.getFile("Breadth-First Search").path, "existing card navigated");

    // Cmd-click -> editor
    for (const fn of links[1].listeners.click || []) fn({ metaKey: true, preventDefault() {} });
    await flushMicrotasks();
    assert.equal(h.openedLinks.length, before + 1, "Cmd-click opens the editor");

    // Setting: editor tabs
    h.plugin.data.settings.chat.linkTarget = "editor";
    links[1].click();
    await flushMicrotasks();
    assert.equal(h.openedLinks.length, before + 2, "editor setting routes plain clicks to the editor");

    assert.ok(h.commands.has("open-note-card"), "command registered");
    assert.ok(h.views.has("qed-reader"), "reader view registered");
  });
});

describe("Note cards from quizzes and reviews", () => {
  test("a link in a revealed quiz answer opens the note card, closes the modal, and never opens an editor tab", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const ws = h.app.workspace;
    const leaves = [];
    const origGetLeaf = ws.getLeaf;
    ws.getLeaf = (...a) => {
      const l = origGetLeaf.apply(ws, a);
      leaves.push(l);
      return l;
    };
    const pool = await h.plugin.quizPool(null);
    const withLink = pool.find((x) => /\[\[[^\]]+\]\]/.test(x.check.answer || ""));
    assert.ok(withLink, "some self-check answer links to a note");
    const quiz = new h.PluginClass.QuizModal(h.plugin, [withLink], "Final scope");
    quiz.pick = () => withLink;
    await quiz.open();
    await flushMicrotasks();
    await quiz.revealAnswer();
    const link = quiz.answerEl.querySelector("a.internal-link");
    assert.ok(link, "revealed answer renders its wikilink");
    const before = h.openedLinks.length;
    link.click();
    await flushMicrotasks();
    assert.equal(quiz.isOpen, false, "modal closes when a link is followed");
    assert.equal(h.openedLinks.length, before, "no editor tab");
    assert.equal(leaves.length, 1);
    assert.equal(leaves[0].viewState.type, "qed-reader");
    assert.ok(leaves[0].viewState.state.path.endsWith(".md"));

    // Cmd-click still reaches the editor
    const quiz2 = new h.PluginClass.QuizModal(h.plugin, [withLink], "Final scope");
    quiz2.pick = () => withLink;
    await quiz2.open();
    await flushMicrotasks();
    await quiz2.revealAnswer();
    const link2 = quiz2.answerEl.querySelector("a.internal-link");
    for (const fn of link2.listeners.click || []) fn({ metaKey: true, preventDefault() {} });
    await flushMicrotasks();
    assert.equal(h.openedLinks.length, before + 1, "Cmd-click opens the editor");
  });
});

describe("Note cards from Q.E.D. Home", () => {
  test("lecture chips open the card, a card visit counts as opening the note, and the status bar sees the card's lecture", async () => {
    const h = createHarness();
    await h.plugin.onload();
    const ws = h.app.workspace;
    const leaves = [];
    const origGetLeaf = ws.getLeaf;
    ws.getLeaf = (...a) => {
      const l = origGetLeaf.apply(ws, a);
      leaves.push(l);
      return l;
    };
    const home = h.createHomeView();
    await home.onOpen();
    const chip = home.contentEl.querySelector(".qed-skill-chip");
    assert.ok(chip, "skills panel renders lecture chips");
    const before = h.openedLinks.length;
    chip.click();
    await flushMicrotasks();
    assert.equal(h.openedLinks.length, before, "no editor tab");
    assert.equal(leaves.length, 1);
    assert.equal(leaves[0].viewState.type, "qed-reader", "chip opens the note card");
    assert.ok(/^wiki\/lectures\/L\d\d /.test(leaves[0].viewState.state.path), `card shows a lecture: ${leaves[0].viewState.state.path}`);

    // Reading in a card counts as a visit and keeps Continue and the status bar working
    const l18 = h.getFile("L18 Graph Traversals");
    h.setActiveFile(null);
    const reader = h.createReaderView();
    await reader.showNote(l18);
    assert.ok(h.plugin.data.lectures[l18.path] && h.plugin.data.lectures[l18.path].visited, "visited recorded from the card");
    assert.equal(h.plugin.data.last.path, l18.path, "Continue remembers the card's note");
    assert.equal(h.plugin.currentLecture().file.path, l18.path, "currentLecture resolves through the card when no file view is active");
    assert.equal(h.plugin.data.activity && Object.keys(h.plugin.data.activity).length, 0, "a card visit never bumps retrieval activity");

    // Cmd-click on a chip still opens the editor
    for (const fn of chip.listeners.click || []) fn({ metaKey: true, preventDefault() {} });
    await flushMicrotasks();
    assert.equal(h.openedLinks.length, before + 1);
  });
});


/* ========================================================================
 * 13. Setup guide: what to do when Claude Code is missing or signed out
 * ======================================================================== */

describe("Math-Brain setup guide", () => {
  async function setupHarness(opts = {}) {
    const h = createHarness();
    const fake = fakeClaude(() => ({ events: streamedAnswer("sess-x", "ok") }));
    if (opts.loggedIn === false) fake.loggedIn = false;
    await h.plugin.onload();
    const client = h.plugin.brainClient;
    client.spawnImpl = fake.spawn;
    client._resolved = { command: "claude", path: opts.missing ? null : "/fake/bin/claude", env: {} };
    return { h, fake, client };
  }

  test("checkSetup stages: missing command, signed out, ready; probes never count as turns", async () => {
    const missing = await setupHarness({ missing: true });
    const s1 = await missing.client.checkSetup();
    assert.equal(s1.ok, false);
    assert.equal(s1.stage, "command");
    assert.ok(s1.probeDirs.includes("/opt/homebrew/bin"));
    assert.equal(missing.fake.probes.length, 0, "no probes when the command is not even found");

    const out = await setupHarness({ loggedIn: false });
    const s2 = await out.client.checkSetup();
    assert.equal(s2.stage, "login");
    assert.equal(s2.loggedIn, false);
    assert.equal(s2.version, "2.1.293 (Claude Code)");
    assert.equal(out.fake.probes.length, 2, "version and auth status were asked");
    assert.equal(out.fake.calls.length, 0, "no model turn was spent");

    const ready = await setupHarness();
    const s3 = await ready.client.checkSetup();
    assert.equal(s3.ok, true);
    assert.equal(s3.stage, "ok");
    assert.equal(s3.authMethod, "claude.ai");
    assert.strictEqual(await ready.client.checkSetup(), s3, "cached until forced");
    assert.notStrictEqual(await ready.client.checkSetup({ force: true }), s3, "force re-checks");

    // A runtime login failure flips the cached status back to the guide
    assert.ok(ready.client.noteRuntimeError(new Error("Not logged in · Please run /login")));
    assert.equal(ready.client.setup.stage, "login");
    assert.ok(!ready.client.noteRuntimeError(new Error("Claude Code exited with code 1: something else")));
  });

  test("the chat shows the guide with install commands and disables Send when Claude Code is missing; sending spawns nothing", async () => {
    const { h, fake } = await setupHarness({ missing: true });
    const view = h.createChatView();
    await view.drawChat();
    await flushMicrotasks();
    await view.drawChat();
    const card = view.contentEl.querySelector(".qed-setup");
    assert.ok(card, "guide shown");
    const text = card.textContent;
    assert.ok(text.includes("Math-Brain needs Claude Code"));
    assert.ok(text.includes("curl -fsSL https://claude.ai/install.sh | bash"), "install command offered");
    assert.ok(text.includes("Claude Code command"), "points at the command setting");
    assert.ok(card.querySelector(".qed-setup-recheck"), "Check again available");
    assert.ok(card.querySelectorAll(".qed-setup-step").length === 3);
    assert.ok(view.contentEl.querySelector(".qed-chat-send").disabled, "Send disabled");
    assert.equal(await view.submit("hello"), false);
    assert.equal(fake.calls.length, 0, "nothing spawned");
    assert.equal(h.plugin.data.chat.messages.length, 0, "no message recorded");
  });

  test("signed out: the guide says to run claude auth login; ready: composer works and no guide", async () => {
    const out = await setupHarness({ loggedIn: false });
    await out.client.checkSetup();
    const v1 = out.h.createChatView();
    await v1.drawChat();
    const card = v1.contentEl.querySelector(".qed-setup");
    assert.ok(card && card.textContent.includes("claude auth login"));
    assert.ok(card.textContent.includes("Claude Code found: /fake/bin/claude"), "the found step is reported as done");

    const ready = await setupHarness();
    await ready.client.checkSetup();
    const v2 = ready.h.createChatView();
    await v2.drawChat();
    assert.equal(v2.contentEl.querySelector(".qed-setup"), null, "no guide when ready");
    assert.ok(!v2.contentEl.querySelector(".qed-chat-send").disabled);
    assert.ok(ready.h.commands.has("check-brain-setup"), "setup command registered");
  });

  test("Proof Studio feedback shows the compact guide instead of grading when Claude Code is missing", async () => {
    const { h, fake } = await setupHarness({ missing: true });
    const qs = await h.plugin.course.practicePaperQuestions("Practice Final Walkthrough");
    const view = h.createStudioView();
    await view.loadQuestion(qs[0], { fade: "F3" });
    const confPills = view.contentEl.querySelectorAll(".qed-confidence-pill");
    (confPills.find((p) => /shaky/i.test(p.textContent)) || confPills[0]).click();
    view.contentEl.querySelector(".qed-blank-editor").setInputValue("Line one.\nLine two.");
    await view.commitAttempt();
    const r = await view.requestBrainReview();
    assert.equal(r, null);
    assert.equal(fake.calls.length, 0, "no grading turn spawned");
    const card = view.contentEl.querySelector(".qed-review .qed-setup.is-compact");
    assert.ok(card, "compact guide inside the review box");
    assert.ok(card.textContent.includes("Install Claude Code"));
    assert.ok(!view.brainReviewError, "no error recorded; the guide is the message");
  });
});

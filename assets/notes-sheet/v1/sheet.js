// Renders the math, then checks the sheet and writes a report that build.sh reads from the DOM dump.
// Result: document.title becomes "SHEET-OK …" or "SHEET-FAIL …"; details in <pre id="build-report">.
// The #unchecked page is removed only when every check passes, so a printed PDF with 3 pages is a failed build.
document.addEventListener("DOMContentLoaded", async () => {
  const problems = [], notes = [];
  const t0 = performance.now();

  // 1. KaTeX
  if (typeof katex === "undefined" || typeof renderMathInElement !== "function") {
    problems.push("KaTeX did not load (katex or auto-render missing)");
  } else {
    renderMathInElement(document.body, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      ignoredClasses: ["no-math"], throwOnError: false,
      errorCallback: (msg, err) => problems.push("KaTeX: " + String(err).slice(0, 140)) });
  }
  // keep "$x$." together: a line may not start with the punctuation that follows a formula
  document.querySelectorAll(".katex").forEach(k => {
    const p = k.parentElement;   // auto-render wraps each inline formula in a bare <span>
    if (!p || p.classList.contains("katex-display")) return;
    const host = (p.tagName === "SPAN" && !p.className) ? p : k;
    const next = host.nextSibling;
    if (next && next.nodeType === 3 && /^[.,;:)!?]/.test(next.data)) {
      const m = next.data.match(/^[.,;:)!?]+/)[0], wrap = document.createElement("span");
      wrap.className = "nobr"; host.replaceWith(wrap); wrap.append(host, m); next.data = next.data.slice(m.length);
    }
  });
  await document.fonts.ready;
  const katexNodes = document.querySelectorAll(".katex").length;
  const katexErrors = [...document.querySelectorAll(".katex-error")].map(e => e.getAttribute("title") || e.textContent);
  if (katexNodes === 0) problems.push("no rendered math (.katex nodes = 0)");
  katexErrors.forEach(e => problems.push("KaTeX error: " + e.slice(0, 120)));
  const pages = [...document.querySelectorAll(".side:not(#unchecked)")];
  // a stray $ leaves raw TeX on the page
  const raw = pages.flatMap(s => (s.innerText.match(/\$[^$\s][^$]{0,40}/g) || []));
  raw.slice(0, 5).forEach(r => problems.push("unrendered TeX: " + r.replace(/\s+/g, " ")));
  if (raw.length > 5) problems.push(`… and ${raw.length - 5} more unrendered $…$`);

  // 2. Fonts: the line budget assumes the text face is really used, in every weight and style the sheet sets
  const face = getComputedStyle(document.body).getPropertyValue("--font-text").split(",")[0].trim().replace(/"/g, "");
  const loaded = [...document.fonts].filter(f => f.status === "loaded");
  const has = (family, weight, style) => loaded.some(f => f.family.replace(/"/g, "") === family
    && (!weight || String(f.weight) === String(weight) || (f.weight.includes(" ") && (() => { const [a, b] = f.weight.split(" ").map(Number); return weight >= a && weight <= b; })()))
    && (!style || f.style === style));
  [[400, "normal"], [400, "italic"], [600, "normal"], [700, "normal"]].forEach(([w, s]) => {
    if (!has(face, w, s)) problems.push(`text face ${face} ${w} ${s} not loaded (layout would differ from the budget)`);
  });
  ["KaTeX_Main", "KaTeX_Math"].forEach(f => { if (!has(f)) problems.push(`math face ${f} not loaded`); });

  // 3. Fit: vertical and horizontal, per side
  const row = parseFloat(getComputedStyle(document.body).lineHeight);   // px per body row
  const sides = {};
  pages.forEach(side => {
    const box = side.getBoundingClientRect(), pad = parseFloat(getComputedStyle(side).paddingBottom);
    const limit = box.bottom - pad;
    const footer = side.querySelector(":scope > footer");
    const used = Math.max(...[...side.querySelectorAll(".flow > *")].map(e => e.getBoundingClientRect().bottom));
    const room = limit - (footer ? footer.getBoundingClientRect().height : 0) - used;   // the footer is pushed past the page when content overflows, so measure by height, not position
    const slackRows = room / row;
    const sections = Object.fromEntries([...side.querySelectorAll(".flow > [id]")].map(e => [e.id, +(e.getBoundingClientRect().height / row).toFixed(1)]));
    // per-column heights, so an overflow report says which column of a band to trim
    const cols = Object.fromEntries([...side.querySelectorAll(".flow > [id]")].map(e => {
      const h = el => {   // content height: grid areas stretch, so measure from the first child's top to the last child's bottom
        if (!el) return 0; const kids = [...el.children]; if (!kids.length) return 0;
        const rs = kids.map(k => k.getBoundingClientRect());
        return +((Math.max(...rs.map(r => r.bottom)) - Math.min(...rs.map(r => r.top))) / row).toFixed(1); };
      if (e.classList.contains("tpl")) return [e.id, { left: h(e.querySelector(".left")), right: h(e.querySelector(".right")) + h(e.querySelector(".traps")) }];
      return [e.id, Object.fromEntries([...e.querySelectorAll(".cols > div")].map((d, i) => ["col" + (i + 1), h(d)]))];
    }));
    sides[side.id] = { slackRows: +slackRows.toFixed(1), sections, cols };
    if (room < -0.05 * row || side.scrollHeight > side.clientHeight + 1)
      problems.push(`${side.id} overflows by ${(-slackRows).toFixed(1)} rows`);
    // horizontal: every formula, table and figure must sit inside its own cell or column
    side.querySelectorAll(".katex, table, svg, img").forEach(el => {
      const cell = el.parentElement.closest("td, th, .cols > *, .left, .right, .traps, .strip, .flow > *");
      if (!cell) return;
      let r = el.getBoundingClientRect();
      if (el.classList.contains("katex")) {        // a display formula's box is the column; measure its ink instead
        const bases = [...el.querySelectorAll(".katex-html > *")].map(b => b.getBoundingClientRect());
        if (bases.length) r = { left: Math.min(...bases.map(b => b.left)), right: Math.max(...bases.map(b => b.right)) };
      }
      const c = cell.getBoundingClientRect();
      if (r.left < c.left - 1 || r.right > c.right + 1)
        problems.push(`${side.id}: ${el.closest("[id]")?.id || "?"} ${el.classList.contains("katex") ? "formula" : el.tagName.toLowerCase()} sticks out of its column by ${Math.round(Math.max(c.left - r.left, r.right - c.right))}px: ${el.textContent.slice(0, 40)}`);
    });
    // no printed line may start with punctuation left over from a wrapped formula
    const walker = document.createTreeWalker(side, NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) {
      if (!/^[.,;:)!?]/.test(n.data) || n.parentElement.closest(".katex, .nobr")) continue;
      const range = document.createRange(); range.setStart(n, 0); range.setEnd(n, 1);
      const rect = range.getBoundingClientRect(); const cell = n.parentElement.closest(".left, .right, .traps, .cols > *, td, th, p");
      if (cell && rect.left - cell.getBoundingClientRect().left < 1.5) notes.push(`${side.id}: a line starts with "${n.data[0]}" in ${n.parentElement.closest("[id]")?.id || "?"}`);
    }
  });

  // 4. Cross-references: every chip resolves and reads as its target; every band has an id, an area and its own chip on the left
  const ids = new Set([...document.querySelectorAll("[id]")].map(e => e.id));
  document.querySelectorAll("a.ref").forEach(a => {
    const t = a.getAttribute("href").slice(1);
    if (!ids.has(t)) problems.push(`broken ref ${a.textContent} → #${t}`);
    if (!a.closest(".legend") && a.textContent.trim() !== t) problems.push(`chip text ${a.textContent} ≠ href #${t}`);
  });
  document.querySelectorAll("section.tpl").forEach(s => {
    if (!s.id || !s.dataset.area) problems.push(`template without id or data-area: ${s.id || s.outerHTML.slice(0, 60)}`);
    if (!s.querySelector(`.left a.ref[href="#${s.id}"]`)) problems.push(`${s.id}: no id chip on the left`);
    if (!s.querySelector(".right")) problems.push(`${s.id}: no examples (.right)`);
  });
  if (notes.length) problems.push(...notes);   // a line starting with punctuation is a real defect on this sheet

  const ok = problems.length === 0;
  if (ok) document.getElementById("unchecked")?.remove();
  const report = { ok, problems, katexNodes, sides, pages: pages.length, checkMs: Math.round(performance.now() - t0) };
  document.getElementById("build-report").textContent = JSON.stringify(report);
  document.title = (ok ? "SHEET-OK" : "SHEET-FAIL") + " " + Object.entries(sides).map(([k, v]) => `${k}:${v.slackRows}`).join(" ");
});

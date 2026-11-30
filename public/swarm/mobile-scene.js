import { layerText } from "./portfolio-scene.js";

// The narrow canvas uses the same drawing tools and content layers as desktop.
// Coordinates are in a 390-unit artboard so the pointer tips and text stay aligned.
export const mobileChapters = { "#projects": 690, "#internships": 3270, "#reach-me": 4310 };

export function mobileScene({ text, rect, path, guide, duplicate, styles, elements, tasks, groups, count }) {
  const margin = 24, width = 342;
  const heading = { ...styles.h2, size: 34 };
  const intro = { ...styles.h1, size: 38 };
  const copy = { ...styles.body, size: 16 };
  const label = { ...styles.small, size: 12 };
  const ink = "#121417";
  function words(id, x, y, style = copy, options = {}) {
    return text(id, x, y, layerText(id, ""), style, options);
  }
  function line(id, y) {
    path(id, [{ x: 12, y }, { x: 378, y }], { stroke: "#D7DADE" });
  }
  function button(id, caption, x, y, w, dark = true) {
    const shape = rect(id, x, y, w, 44, { r: 8, fill: dark ? ink : "#fff", stroke: "#D7DADE" });
    words(caption, x, y + 11, dark ? styles.btn : styles.btnDark, { w, align: "center", deps: [shape] });
  }
  const snap = "mobile-margin";
  guide(snap, "x", margin, 80);
  words("brand", margin, 35, styles.brand);
  words("nav0", 245, 37, styles.nav);
  words("nav0~2", 303, 37, styles.nav);
  line("nav-border", 76);
  words("h-title", margin, 106, intro, { w: width, snap, grow: true });
  words("h-lead", margin, 218, copy, { w: width, snap });
  button("h-btn1", "h-btn1-t", margin, 335, 164);
  button("h-btn2", "h-btn2-t", 200, 335, 166, false);
  const dispatch = rect("g-disp", margin, 413, width, 55, { r: 8, fill: ink });
  words("g-disp-t", 38, 423, styles.nodeWhite, { deps: [dispatch] });
  words("g-disp-s", 38, 444, { ...label, color: "#b5bcc4" }, { deps: [dispatch] });
  path("graph-bus", [{ x: 195, y: 468 }, { x: 195, y: 483 }, { x: 106, y: 483 }, { x: 106, y: 495 }], { deps: [dispatch] });
  path("graph-branch", [{ x: 195, y: 483 }, { x: 282, y: 483 }, { x: 282, y: 495 }], { deps: [dispatch] });
  rect("w0", margin, 495, 164, 55, { r: 8, stroke: "#D7DADE" });
  words("w0-n", 36, 503, styles.nodeName, { deps: ["r:w0"] });
  words("w0-s", 36, 527, label, { deps: ["r:w0"] });
  duplicate("workers", ["w0", "w0-n", "w0-s"], [[178, 0], [0, 65], [178, 65]].map(([dx, dy]) => ({ dx, dy, edits: [] })));
  words("l-label", margin, 637, label);
  ["Python", "FastAPI", "PostgreSQL"].forEach((name, i) => text("mobile-tool-" + i, margin + i * 112, 659, name, styles.nav));
  line("work-rule", 694);
  words("f-title", margin, 725, heading, { w: width, grow: true });
  words("f-lead", margin, 814, copy, { w: width });
  words("fc-title", margin, 918, styles.h3);
  words("fc-body", margin, 955, copy, { w: width });
  const cards = Array.from({ length: 5 }, (_, index) => ({ dx: 0, dy: (index + 1) * 155, edits: [] }));
  duplicate("projects", ["fc-title", "fc-body"], cards);
  for (let i = 0; i < 6; i++) line("project-rule-" + i, 902 + i * 155);
  line("rolecall-rule", 1832);
  words("c-title", margin, 1865, heading, { w: width, grow: true });
  words("c-body", margin, 1961, copy, { w: width });
  words("c-link", margin, 2078, styles.nav);
  const terminal = rect("c-win", 16, 2128, 358, 300, { r: 10, fill: "#131518" });
  words("c-file", 294, 2142, styles.codeDim, { deps: [terminal] });
  rect("rolecall-screen", 21, 2170, 348, 236, { r: 6, fill: "#fff", deps: [terminal] });
  for (let i = 0; i < 4; i++) {
    const suffix = i ? "~" + i : "", x = margin + i % 2 * 177, y = 2480 + Math.floor(i / 2) * 106;
    words("st-n" + suffix, x, y, { ...styles.stat, size: 40 });
    words("st-l" + suffix, x, y + 45, { ...copy, size: 14 }, { w: 153 });
  }
  line("steps-rule", 2714);
  words("p-title", margin, 2744, heading, { w: width, grow: true });
  for (let i = 0; i < 3; i++) {
    const suffix = i ? "~" + i : "", y = 2866 + i * 132;
    words("ps-t" + suffix, margin, y, styles.h3);
    words("ps-b" + suffix, margin, y + 34, copy, { w: width });
  }
  line("experience-rule", 3270);
  words("$-title", margin, 3300, heading, { w: width, grow: true });
  words("$-lead", margin, 3390, copy, { w: width });
  for (let i = 0; i < 3; i++) {
    const suffix = i ? "~" + i : "", y = 3490 + i * 270;
    const card = rect("pc" + suffix, 16, y, 358, 248, { r: 12, stroke: "#D7DADE" });
    const deps = [card];
    words("pc-name" + suffix, 32, y + 18, label, { deps });
    words("pc-price" + suffix, 32, y + 43, heading, { deps });
    words("pc-per" + suffix, 32, y + 89, label, { deps });
    words("pc-desc" + suffix, 32, y + 120, copy, { w: 326, deps });
    words("pc-btn-t" + suffix, 32, y + 207, styles.nav, { deps });
  }
  line("contact-rule", 4310);
  words("x-title", margin, 4345, intro, { w: width, grow: true });
  words("x-lead", margin, 4454, copy, { w: width });
  button("x-btn", "x-btn-t", margin, 4538, 180);
  text("x-count", margin, 4620, "", label, { w: width, dyn: () => count() + " cursors have worked on this page." });
  line("footer-rule", 4680);
  for (let i = 0; i < 3; i++) {
    const suffix = i ? "~" + i : "", x = margin + i * 120;
    words("fc-h" + suffix, x, 4710, styles.nav);
    for (let j = 1; j <= 3; j++) words("fc-" + j + suffix, x, 4720 + j * 34, { ...styles.item, size: 14 });
  }
  words("f-copy", margin, 4880, label);
  return { els: elements, tasks, groups, height: 4950 };
}

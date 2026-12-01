// Workers exist only while they own a task in the construction sequence.
export function advanceWorkers(engine, ready, delta) {
  const limit = engine.vp.vw < 760 ? 9 : 40;
  const workers = engine.cursors;
  for (const worker of workers) {
    worker.press = Math.max(0, worker.press - delta * 6);
    if (!worker.gen.next(delta).done) continue;
    worker.task.state = "done";
    worker.task.doneAt = engine.time;
    if (worker.sticky) worker.y += engine.stick;
    Object.assign(worker, { task: null, gen: null, ov: null, sticky: false, shape: "arrow" });
  }

  function assign(worker) {
    const task = engine.pick(worker, ready);
    ready.splice(ready.indexOf(task), 1);
    task.state = "active";
    worker.task = task;
    worker.worked = true;
    worker.sticky = engine.isSticky(task);
    if (worker.sticky) worker.y -= engine.stick;
    worker.gen = engine.run(worker, task);
    worker.gen.next();
  }

  for (let index = workers.length - 1; index >= 0; index--) {
    const worker = workers[index];
    if (worker.task) continue;
    if (ready.length && workers.length <= limit) assign(worker);
    else {
      engine.retiredWorkers++;
      workers.splice(index, 1);
    }
  }
  engine.spawnCooldown -= delta;
  if (!ready.length || workers.length >= limit || engine.spawnCooldown > 0) return;
  const fromLeft = engine.nextId % 2 === 0;
  const entry = engine.fromViewport(fromLeft ? -14 : engine.vp.vw + 14, engine.vp.vh * (.2 + Math.random() * .6));
  const worker = engine.makeCursor(entry.x, entry.y);
  assign(worker);
  workers.push(worker);
  engine.spawnCooldown = .045;
}

// A pointer passing a worker nudges its tool, then the tip settles back on the job.
export function nudgeWorkers(engine, event) {
  const last = engine.mouse;
  engine.mouse = { x: event.clientX, y: event.clientY };
  if (!last || event.pointerType === "touch") return;
  const dx = event.clientX - last.x, dy = event.clientY - last.y;
  const length = Math.hypot(dx, dy);
  if (length < 3) return;
  for (const worker of engine.cursors) {
    const x = engine.vp.left + worker.x * engine.vp.s;
    const y = (worker.y + (worker.sticky ? engine.stick : 0)) * engine.vp.s - engine.vp.scrollY;
    const projection = Math.max(0, Math.min(1, ((x - last.x) * dx + (y - last.y) * dy) / length ** 2));
    const ox = x - last.x - projection * dx, oy = y - last.y - projection * dy;
    const distance = Math.hypot(ox, oy);
    if (distance >= 32) continue;
    const push = Math.min(36, length) * (1 - distance / 32);
    worker.nudge = { x: (distance > 1 ? ox / distance : dx / length) * push,
      y: (distance > 1 ? oy / distance : dy / length) * push, time: engine.time };
  }
}

export function toolPosition(engine, worker) {
  const decay = worker.nudge ? Math.exp(-14 * (engine.time - worker.nudge.time)) : 0;
  return {
    X: engine.vp.left + worker.x * engine.vp.s + (worker.nudge?.x ?? 0) * decay,
    Y: (worker.y + (worker.sticky ? engine.stick : 0)) * engine.vp.s + (worker.nudge?.y ?? 0) * decay,
  };
}

// Returning readers get the completed row immediately. Later sections keep
// their normal tasks and animate when they enter the viewport.
function restoreProjectRow(engine, slug) {
  const target = document.getElementById("project-" + slug);
  if (!target) return;
  const bottom = parseFloat(target.style.top) / engine.vp.s + 150;
  function finish(task) {
    if (!task || task.state === "done") return;
    for (const id of task.deps) finish(engine.byTask.get(id));
    const spec = task.spec;
    const layers = spec.type === "dup"
      ? engine.groups.get(spec.group).copies[spec.k].ids
      : [spec.el];
    for (const id of layers) {
      const layer = engine.els.get(id);
      if (!layer) continue;
      layer.vis = layer.kind !== "guide";
      if (layer.kind === "text") layer.shown = layer.text;
      if (layer.kind === "rect") layer.styled = true;
      if (layer.kind === "path") {
        layer.placed = layer.pts.length;
        layer.shut = layer.closed;
        layer.fillOn = Boolean(layer.fill);
      }
      layer.v++;
    }
    task.state = "done";
    task.doneAt = engine.time;
  }
  for (const task of engine.tasks) if (task.y <= bottom) finish(task);
  target.scrollIntoView();
}

export function runCanvas(engine, designWidth, repaint) {
  let frame = 0;
  let initializing = true;
  let previous = performance.now();
  let settleUntil = 0;
  let focusSlug = "";
  function focusProject() {
    if (!focusSlug) return;
    const href = "/projects/" + CSS.escape(focusSlug);
    const link = document.querySelector(`[data-layer^="fc-title"][href="${href}"]`);
    if (link && link.textContent === link.getAttribute("aria-label")) {
      link.focus({ preventScroll: true });
      focusSlug = "";
    }
  }
  function chapterChanged() {
    focusSlug = location.hash.startsWith("#project-") ? location.hash.slice(9) : "";
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
    focusProject();
    wake();
  }
  function wake() {
    if (initializing || frame || document.hidden || window.canvasPaused) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (document.hidden || window.canvasPaused) return;
    focusProject();
    engine.step((now - previous) / 1000);
    previous = now;
    repaint();
    if (engine.cursors.length) settleUntil = engine.time + 2.4;
    if (engine.cursors.length || engine.available().length || engine.time < settleUntil) {
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    const vw = document.documentElement.clientWidth;
    const s = Math.min(1, vw / designWidth);
    Object.assign(engine.vp, { vw, vh: innerHeight, s, left: (vw - designWidth * s) / 2 });
    repaint();
    wake();
  }
  function fontsChanged() { engine.refreshNavigation(designWidth); repaint(); }
  function scroll() { engine.setScroll(scrollY); wake(); }
  function pointerMove(event) { nudgeWorkers(engine, event); }
  function pointerLeave() { engine.mouse = null; }
  const listeners = [
    [window, "hashchange", chapterChanged], [window, "resize", resize], [window, "scroll", scroll], [window, "canvasplayback", wake],
    [window, "pointermove", pointerMove], [document.documentElement, "pointerleave", pointerLeave],
    [document, "visibilitychange", wake], [document.fonts, "loadingdone", fontsChanged],
  ];
  for (const [target, event, fn] of listeners) target.addEventListener(event, fn, { passive: true });
  engine.start();
  resize();
  scroll();
  function rememberProject(event) {
    const path = event.target.closest?.('a[href^="/projects/"]')?.pathname;
    if (path) history.replaceState({ ...history.state, returnProject: path.split("/").pop() }, "");
  }
  document.addEventListener("click", rememberProject);
  let focusFrame = 0;
  const anchorFrame = requestAnimationFrame(() => {
    initializing = false;
    const returning = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
    const slug = location.hash.startsWith("#project-") ? location.hash.slice(9) : returning && history.state?.returnProject;
    if (slug) {
      restoreProjectRow(engine, slug);
      scroll();
      repaint();
      focusSlug = slug;
      focusFrame = requestAnimationFrame(focusProject);
    } else document.getElementById(location.hash.slice(1))?.scrollIntoView();
    wake();
  });
  return () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(anchorFrame);
    cancelAnimationFrame(focusFrame);
    document.removeEventListener("click", rememberProject);
    for (const [target, event, fn] of listeners) target.removeEventListener(event, fn);
  };
}

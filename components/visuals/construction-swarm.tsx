"use client";

import { useEffect, useRef, useState } from "react";
import { getDocumentView, VIEW_CHANGE_EVENT } from "@/components/orrery/mode";
import { readMotionEnvironment } from "@/lib/motion";
import { flickAway, pursue } from "@/lib/swarm-motion";

const COLORS = ["#f24e1e", "#a259ff", "#1abcfe", "#0acf83", "#ff7262", "#ffc700", "#9747ff", "#0d99ff"];
const TARGETS = "[data-assemble], .home-document .doc-title, .home-document .entry, .home-document .work-title, .home-document .document-project-map, .home-document .cap-row, .home-document .reflist-row, .close-title";
const ARROW = "M 0 0 L 4.9 15.4 L 7.7 9.1 L 14.7 6.3 Z";
type Task = { element: HTMLElement; x: number; y: number; w: number; h: number; started: number; worker: number };

/** Original renderer inspired by a collaborative design canvas. Content stays semantic HTML. */
export function ConstructionSwarm() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const completed = useRef(new WeakSet<Element>());
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const environment = readMotionEnvironment();
    const fine = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const path = new Path2D(ARROW);
    const queue: HTMLElement[] = [];
    const tasks: Task[] = [];
    const known = new Set<Element>();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollY = window.scrollY;
    let frame = 0;
    let previous = 0;
    let disposed = false;
    let pointer: { x: number; y: number; time: number; dx: number; dy: number; speed: number } | null = null;
    let geometryDirty = true;
    const createAgent = (index: number) => ({
      x: width * .76 + Math.cos(index * 2.4) * 100,
      y: Math.min(height * .5, 400) + Math.sin(index * 2.4) * 100,
      vx: 0, vy: 0, angle: 0, flickedAt: -Infinity,
    });
    const agents = Array.from({ length: width < 760 ? 9 : 40 }, (_, index) => createAgent(index));
    let hovered: Element | null = null;
    let focused: Element | null = null;
    let opened: HTMLDetailsElement | null = null;
    let openedUntil = 0;
    let guideElement: Element | null = null;
    let route: { x: number; top: number; bottom: number; endX: number } | null = null;
    let guideStart = 0;
    const guideSelector = ".studio-node, .home-document summary, .work-links a, .reflist-links a";

    function guideTarget(target: EventTarget | null) {
      return target instanceof Element ? target.closest(guideSelector) : null;
    }
    function onHover(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      hovered = guideTarget(event.type === "pointerout" ? event.relatedTarget : event.target);
      schedule();
    }
    function onFocus(event: FocusEvent) {
      focused = guideTarget(event.type === "focusout" ? event.relatedTarget : event.target);
      schedule();
    }
    function onToggle(event: Event) {
      if (!(event.target instanceof HTMLDetailsElement) || !event.target.closest(".home-document")) return;
      opened = event.target.open ? event.target : null;
      openedUntil = performance.now() + 1800;
      geometryDirty = true;
      schedule();
    }
    function measureRoute(element: Element) {
      const box = element.getBoundingClientRect();
      if (!box.height || box.bottom < 0 || box.top > height) return null;
      if (element.matches(".studio-node")) {
        const root = element.closest(".studio-system")?.querySelector(".studio-dispatch");
        if (root) return { x: box.left - 11, top: root.getBoundingClientRect().bottom, bottom: box.top + box.height / 2, endX: box.left };
      }
      // Keep scouts beside the text, including on long, expanded disclosures.
      const x = Math.max(6, box.left - 8);
      return { x, top: Math.max(6, box.top), bottom: Math.min(height - 6, box.bottom), endX: x };
    }
    const enabled = () => !paused && getDocumentView() === "document" && !document.hidden
      && !environment.reducedMotion.matches && !environment.savesData();

    function clearTask(task: Task) {
      task.element.removeAttribute("data-assembly");
      task.element.style.removeProperty("--assembly-progress");
    }
    function stop() {
      cancelAnimationFrame(frame); frame = 0; previous = 0;
      ctx!.clearRect(0, 0, width, height);
      canvas!.dataset.active = "false";
      tasks.forEach(clearTask);
    }
    function schedule() {
      if (!frame && enabled() && !disposed) frame = requestAnimationFrame(draw);
    }
    function measure() {
      for (const task of tasks) {
        const box = task.element.getBoundingClientRect();
        task.x = box.x; task.y = box.y + scrollY; task.w = box.width; task.h = box.height;
      }
      geometryDirty = false;
    }
    function resize() {
      width = window.innerWidth; height = window.innerHeight;
      const count = width < 760 ? 9 : 40;
      while (agents.length < count) agents.push(createAgent(agents.length));
      agents.length = count;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(width * scale); canvas!.height = Math.round(height * scale);
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);
      geometryDirty = true; schedule();
    }
    function preferences() {
      stop(); geometryDirty = true; schedule();
    }
    function onScroll() {
      scrollY = window.scrollY; geometryDirty = true; schedule();
    }
    function onPointer(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      const time = performance.now();
      const dx = event.clientX - (pointer?.x ?? event.clientX);
      const dy = event.clientY - (pointer?.y ?? event.clientY);
      const distance = Math.hypot(dx, dy);
      if (pointer && distance < .5) return;
      const speed = distance / Math.max(.008, (time - (pointer?.time ?? time - 16)) / 1000);
      if (enabled()) {
        const next = { x: event.clientX, y: event.clientY };
        for (const agent of agents) {
          if (time - agent.flickedAt < 90) continue;
          if (flickAway(agent, pointer ?? next, next, speed)) agent.flickedAt = time;
        }
      }
      pointer = { x: event.clientX, y: event.clientY, time, dx: distance ? dx / distance : 1, dy: distance ? dy / distance : 0, speed };
      schedule();
    }
    function onLeave(event: PointerEvent) { if (!event.relatedTarget) pointer = null; }
    function onKey() { pointer = null; }
    function assign(time: number) {
      while (tasks.length < (width < 760 ? 2 : 4) && queue.length) {
        const element = queue.shift()!;
        if (!element.isConnected || completed.current.has(element)) continue;
        const box = element.getBoundingClientRect();
        if (box.width === 0 || box.height === 0) continue;
        if (box.bottom < 70 || box.top > height + 120) { known.delete(element); observer?.unobserve(element); observer?.observe(element); continue; }
        const worker = agents.findIndex((_, index) => !tasks.some(task => task.worker === index));
        tasks.push({ element, x: box.x, y: box.y + scrollY, w: box.width, h: box.height, started: time, worker });
        element.dataset.assembly = "building";
      }
    }
    function selection(task: Task, progress: number) {
      const x = task.x - 5, y = task.y - scrollY - 5, w = task.w + 10, h = task.h + 10;
      const opacity = Math.min(1, (1 - progress) * 8);
      ctx!.globalAlpha = opacity * .8;
      ctx!.strokeStyle = "#0d99ff"; ctx!.lineWidth = 1;
      const perimeter = 2 * (w + h), length = perimeter * Math.min(1, progress * 1.6);
      ctx!.setLineDash([length, perimeter]); ctx!.strokeRect(x, y, w, h); ctx!.setLineDash([]);
      if (progress > .25) {
        ctx!.globalAlpha = opacity * .3;
        ctx!.setLineDash([3, 4]); ctx!.beginPath();
        ctx!.moveTo(x, 76); ctx!.lineTo(x, height); ctx!.moveTo(0, y); ctx!.lineTo(width, y); ctx!.stroke(); ctx!.setLineDash([]);
        ctx!.globalAlpha = opacity;
        for (const [hx, hy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) {
          ctx!.fillStyle = "#fff"; ctx!.fillRect(hx - 3, hy - 3, 6, 6); ctx!.strokeRect(hx - 3, hy - 3, 6, 6);
        }
        const label = `${Math.round(task.w)} × ${Math.round(task.h)}`;
        ctx!.font = "10px monospace";
        const labelWidth = ctx!.measureText(label).width + 10;
        ctx!.fillStyle = "#0d99ff"; ctx!.fillRect(x + w / 2 - labelWidth / 2, y + h + 7, labelWidth, 17);
        ctx!.fillStyle = "#fff"; ctx!.fillText(label, x + w / 2 - labelWidth / 2 + 5, y + h + 19);
      }
      ctx!.globalAlpha = 1;
    }
    function draw(time: number) {
      frame = 0;
      if (!enabled() || disposed) { stop(); return; }
      const dt = Math.min((time - (previous || time - 16.7)) / 1000, .04); previous = time;
      const inspectingOpen = opened?.open && time < openedUntil;
      const target = inspectingOpen ? opened : pointer ? hovered ?? focused : focused ?? hovered;
      if (target !== guideElement || geometryDirty) {
        if (target !== guideElement) guideStart = time;
        guideElement = target;
        route = target ? measureRoute(target) : null;
      }
      if (geometryDirty) measure();
      assign(time);
      ctx!.clearRect(0, 0, width, height);
      canvas!.dataset.active = "true";
      for (let i = tasks.length - 1; i >= 0; i--) {
        const task = tasks[i];
        const progress = Math.min(1, (time - task.started) / 1700);
        if (progress >= 1) { completed.current.add(task.element); clearTask(task); tasks.splice(i, 1); continue; }
        task.element.style.setProperty("--assembly-progress", String(Math.min(1, progress * 1.8)));
        selection(task, progress);
      }
      const guideWorker = agents.length - 1;
      const activeRoute = time - guideStart < 2400 ? route : null;
      if (activeRoute) {
        ctx!.save();
        ctx!.strokeStyle = "#818de2";
        ctx!.globalAlpha = .5;
        ctx!.beginPath();
        ctx!.moveTo(activeRoute.x, activeRoute.top);
        ctx!.lineTo(activeRoute.x, activeRoute.bottom);
        ctx!.lineTo(activeRoute.endX, activeRoute.bottom);
        ctx!.stroke(); ctx!.restore();
      }
      agents.forEach((agent, index) => {
        const task = tasks.find(candidate => candidate.worker === index);
        let tx: number, ty: number;
        if (task) {
          const progress = Math.min(1, (time - task.started) / 1200);
          const w = task.w + 10, h = task.h + 10;
          let travel = progress * (w + h) * 2;
          if (travel < w) { tx = task.x - 5 + travel; ty = task.y - scrollY - 5; }
          else if ((travel -= w) < h) { tx = task.x + w - 5; ty = task.y - scrollY - 5 + travel; }
          else if ((travel -= h) < w) { tx = task.x + w - 5 - travel; ty = task.y - scrollY + h - 5; }
          else { travel -= w; tx = task.x - 5; ty = task.y - scrollY + h - 5 - travel; }
        } else if (activeRoute && index === guideWorker) {
          const vertical = activeRoute.bottom - activeRoute.top;
          const horizontal = activeRoute.endX - activeRoute.x;
          const phase = Math.min(1, (time - guideStart) / 2400);
          const travel = phase * (vertical + horizontal);
          tx = activeRoute.x + Math.max(0, travel - vertical);
          ty = activeRoute.top + Math.min(vertical, travel);
        } else {
          return;
        }
        const recovery = Math.min(1, (time - agent.flickedAt) / 750);
        const response = task ? 22 : 6 + (index % 5) * .48;
        const previousX = agent.x, previousY = agent.y;
        pursue(agent, tx, ty, dt, 2.4 + (response - 2.4) * recovery);
        // Maintain a small personal-space bubble even while the pointer is resting.
        if (pointer) {
          const dx = agent.x - pointer.x, dy = agent.y - pointer.y, distance = Math.hypot(dx, dy);
          if (distance > .01 && distance < 52) {
            const push = (1 - distance / 52) * 2400 * dt;
            agent.vx += dx / distance * push; agent.vy += dy / distance * push;
          }
        }
        const goalAngle = task && recovery === 1 ? 0 : Math.atan2(agent.vy, agent.vx) + Math.PI / 2.7;
        let turn = goalAngle - agent.angle;
        turn = Math.atan2(Math.sin(turn), Math.cos(turn)); agent.angle += turn * Math.min(1, dt * 8);
        if (recovery < .65) {
          // A short wake makes the direction of a flick visible.
          ctx!.save(); ctx!.globalAlpha = .38 * (1 - recovery / .65);
          ctx!.strokeStyle = COLORS[index % COLORS.length];
          ctx!.beginPath(); ctx!.moveTo(previousX, previousY); ctx!.lineTo(agent.x, agent.y);
          ctx!.stroke(); ctx!.restore();
        }
        ctx!.save(); ctx!.translate(agent.x, agent.y); ctx!.rotate(agent.angle);
        ctx!.globalAlpha = .95;
        ctx!.fillStyle = COLORS[index % COLORS.length]; ctx!.strokeStyle = "#fff"; ctx!.lineWidth = 1.2; ctx!.lineJoin = "round";
        ctx!.shadowColor = "#0003"; ctx!.shadowBlur = 3; ctx!.shadowOffsetY = 1;
        ctx!.fill(path); ctx!.stroke(path); ctx!.restore();
      });
      // Temporary editor rulers connect the construction guides to the canvas.
      if (tasks.length && width >= 760) {
        ctx!.globalAlpha = .9; ctx!.fillStyle = "#2c2c2c";
        ctx!.fillRect(0, 0, width, 16); ctx!.fillRect(0, 0, 16, height);
        ctx!.font = "8px monospace"; ctx!.fillStyle = "#adb3bc";
        for (let x = 100; x < width; x += 100) {
          ctx!.fillRect(x, 12, 1, 4); ctx!.fillText(String(x), x + 4, 10);
        }
        for (let y = Math.ceil(scrollY / 100) * 100; y < scrollY + height; y += 100) {
          ctx!.save(); ctx!.translate(10, y - scrollY); ctx!.rotate(-Math.PI / 2);
          ctx!.fillText(String(y), 4, 0); ctx!.restore();
        }
        ctx!.globalAlpha = 1;
      }
      if (activeRoute || tasks.length || queue.length) schedule(); else stop();
    }
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !known.has(entry.target) && !completed.current.has(entry.target)) {
          known.add(entry.target); queue.push(entry.target as HTMLElement);
        }
      });
      schedule();
    }, { rootMargin: "-75px 0px 80px 0px", threshold: .05 }) : null;
    document.querySelectorAll<HTMLElement>(TARGETS).forEach(element => observer?.observe(element));
    const resizeObserver = new ResizeObserver(() => { geometryDirty = true; schedule(); });
    resizeObserver.observe(document.body);
    const unsubscribe = environment.subscribe(preferences);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerout", onLeave);
    window.addEventListener("keydown", onKey);
    window.addEventListener("blur", stop);
    window.addEventListener(VIEW_CHANGE_EVENT, preferences);
    document.addEventListener("visibilitychange", preferences);
    window.addEventListener("pointerover", onHover);
    window.addEventListener("pointerout", onHover);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    document.addEventListener("toggle", onToggle, true);
    resize();
    return () => {
      window.removeEventListener("pointerover", onHover);
      window.removeEventListener("pointerout", onHover);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onFocus);
      document.removeEventListener("toggle", onToggle, true);
      disposed = true; stop(); observer?.disconnect(); resizeObserver.disconnect(); unsubscribe();
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer); window.removeEventListener("pointerout", onLeave);
      window.removeEventListener("keydown", onKey); window.removeEventListener("blur", stop);
      window.removeEventListener(VIEW_CHANGE_EVENT, preferences); document.removeEventListener("visibilitychange", preferences);
    };
  }, [paused]);

  return <>
    <canvas className="construction-swarm" ref={canvasRef} aria-hidden="true" data-active="false" />
    <button type="button" className="swarm-control" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
      <span className="swarm-control-dot" aria-hidden="true" />
      {paused ? "Canvas paused" : "Live canvas"}<span aria-hidden="true">/</span>{paused ? "Play" : "Pause"}
    </button>
  </>;
}

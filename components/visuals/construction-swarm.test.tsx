import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Link from "next/link";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ConstructionSwarm } from "./construction-swarm";
import { applyView } from "@/components/orrery/mode";

let frames: Map<number, FrameRequestCallback>;
let now: number;
let context: CanvasRenderingContext2D;
let reduced: boolean;
let observed: IntersectionObserverCallback;
function tick(time: number) {
  now = time;
  const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(callback => callback(time));
}
beforeEach(() => {
  frames = new Map(); now = 100; reduced = false;
  document.documentElement.dataset.view = "document";
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  vi.spyOn(performance, "now").mockImplementation(() => now);
  let id = 0;
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => { frames.set(++id, callback); return id; });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(id => { frames.delete(id); });
  vi.spyOn(window, "matchMedia").mockImplementation(query => ({
    get matches() { return query.includes("reduced") ? reduced : true; }, media: query,
    addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }) as unknown as MediaQueryList);
  vi.stubGlobal("Path2D", class {});
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { observed = callback; }
    observe() {} unobserve() {} disconnect() {}
  });
  context = Object.fromEntries(["clearRect", "setTransform", "setLineDash", "strokeRect", "beginPath", "moveTo", "lineTo", "stroke", "fillRect", "fillText", "save", "translate", "rotate", "fill", "restore"].map(name => [name, vi.fn()])) as unknown as CanvasRenderingContext2D;
  context.measureText = vi.fn(() => ({ width: 50 }) as TextMetrics);
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); document.body.innerHTML = ""; });

it("constructs observed content once and removes the temporary reveal mask", () => {
  const { container } = render(<><ConstructionSwarm /><h1 data-assemble>Engineering</h1></>);
  const heading = container.querySelector("h1")!;
  vi.spyOn(heading, "getBoundingClientRect").mockReturnValue({ x: 80, y: 140, top: 140, bottom: 200, width: 400, height: 60 } as DOMRect);
  observed([{ target: heading, isIntersecting: true } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
  tick(120);
  expect(heading).toHaveAttribute("data-assembly", "building");
  expect(context.strokeRect).toHaveBeenCalled();
  expect(context.fill).toHaveBeenCalledTimes(1);
  tick(2000);
  expect(heading).not.toHaveAttribute("data-assembly");
  expect(heading.style.getPropertyValue("--assembly-progress")).toBe("");
  observed([{ target: heading, isIntersecting: true } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
  tick(2100);
  expect(heading).not.toHaveAttribute("data-assembly");
});
it("pauses immediately and restarts only when Play is selected", () => {
  const { container } = render(<ConstructionSwarm />);
  tick(120);
  expect(container.querySelector("canvas")).toHaveAttribute("data-active", "false");
  fireEvent.click(screen.getByRole("button", { name: /Live canvas/ }));
  expect(frames.size).toBe(0);
  expect(container.querySelector("canvas")).toHaveAttribute("data-active", "false");
  fireEvent.scroll(window);
  expect(frames.size).toBe(0);
  fireEvent.click(screen.getByRole("button", { name: /Canvas paused/ }));
  expect(frames.size).toBe(1);
});
it("keeps unassigned desktop cursors off the canvas", () => {
  vi.spyOn(window, "innerWidth", "get").mockReturnValue(1280);
  render(<ConstructionSwarm />);
  tick(120);
  expect(context.fill).not.toHaveBeenCalled();
});
it("traces a focused directory branch and releases it when focus leaves", () => {
  const { container } = render(<><ConstructionSwarm /><nav className="studio-system">
    <div className="studio-dispatch" /><Link href="/projects/tracepilot" className="studio-node">TracePilot</Link>
  </nav></>);
  const link = screen.getByRole("link");
  vi.spyOn(link, "getBoundingClientRect").mockReturnValue({ left: 200, top: 150, bottom: 200, height: 50 } as DOMRect);
  vi.spyOn(container.querySelector(".studio-dispatch")!, "getBoundingClientRect").mockReturnValue({ bottom: 100 } as DOMRect);
  fireEvent.focusIn(link); tick(120);
  expect(context.moveTo).toHaveBeenCalledWith(189, 100);
  expect(context.lineTo).toHaveBeenCalledWith(200, 175);
  vi.mocked(context.moveTo).mockClear();
  fireEvent.focusOut(link); tick(140);
  expect(context.moveTo).not.toHaveBeenCalled();
});
it("disables animation in Orrery and with reduced motion", () => {
  const { unmount } = render(<ConstructionSwarm />);
  tick(120); applyView("orrery");
  expect(frames.size).toBe(0);
  applyView("document"); expect(frames.size).toBe(1);
  unmount(); reduced = true;
  render(<ConstructionSwarm />);
  expect(frames.size).toBe(0);
});
it("sleeps after inactivity and wakes on scrolling", () => {
  const { container } = render(<ConstructionSwarm />);
  tick(120); tick(11000);
  expect(container.querySelector("canvas")).toHaveAttribute("data-active", "false");
  expect(frames.size).toBe(0);
  fireEvent.scroll(window); expect(frames.size).toBe(1);
});
it("keeps a finished canvas quiet when the pointer moves", () => {
  render(<ConstructionSwarm />);
  tick(120);
  const move = new Event("pointermove");
  Object.assign(move, { pointerType: "mouse", clientX: 350, clientY: 220 });
  fireEvent(window, move);
  tick(140);
  expect(context.fill).not.toHaveBeenCalled();
  expect(frames.size).toBe(0);
});
it("cancels frames and event listeners on unmount", () => {
  const { unmount } = render(<ConstructionSwarm />);
  unmount(); fireEvent.scroll(window); applyView("document");
  expect(frames.size).toBe(0);
});
it("preserves readable HTML when canvas is unavailable", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  render(<><ConstructionSwarm /><h1>Engineering</h1></>);
  expect(screen.getByRole("heading")).toBeVisible(); expect(frames.size).toBe(0);
});

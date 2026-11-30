import { expect, it } from "vitest";
import { flickAway, pursue, swarmOrbit } from "./swarm-motion";

it("keeps the drifting flock around the pointer without collapsing or escaping", () => {
  for (const time of [0, 4200, 12800]) {
    const points = Array.from({ length: 50 }, (_, i) => swarmOrbit(i, 50, time, 145));
    for (const point of points) {
      expect(Math.hypot(point.x, point.y)).toBeGreaterThan(80);
      expect(Math.hypot(point.x, point.y)).toBeLessThan(155);
    }
    expect(Math.abs(points.reduce((sum, p) => sum + p.x, 0) / 50)).toBeLessThan(5);
    expect(Math.abs(points.reduce((sum, p) => sum + p.y, 0) / 50)).toBeLessThan(5);
  }
  expect(swarmOrbit(0, 50, 1000, 145)).not.toEqual(swarmOrbit(0, 50, 0, 145));
});

it("chases a relocated pointer gradually and converges without overshooting", () => {
  const agent = { x: 0, y: 0, vx: 0, vy: 0 };
  pursue(agent, 800, 400, 1 / 60, 8);
  expect(agent.x).toBeGreaterThan(0);
  expect(agent.x).toBeLessThan(100);
  for (let i = 0; i < 180; i++) pursue(agent, 800, 400, 1 / 60, 8);
  expect(agent.x).toBeCloseTo(800, 4);
  expect(agent.y).toBeCloseTo(400, 4);
});

it("gives the same pursuit at 30 and 120 frames per second", () => {
  const slow = { x: 0, y: 0, vx: 0, vy: 0 }, fast = { ...slow };
  for (let i = 0; i < 30; i++) pursue(slow, 800, 400, 1 / 30, 8);
  for (let i = 0; i < 120; i++) pursue(fast, 800, 400, 1 / 120, 8);
  expect(slow.x).toBeCloseTo(fast.x, 8);
  expect(slow.y).toBeCloseTo(fast.y, 8);
});

it("flicks agents along a fast sweep even when both pointer endpoints miss", () => {
  const agent = { x: 150, y: 20, vx: 0, vy: 0 };
  expect(flickAway(agent, { x: 0, y: 0 }, { x: 300, y: 0 }, 1200)).toBe(true);
  expect(agent.vy).toBeGreaterThan(500);
  const before = agent.y;
  pursue(agent, 150, 20, .04, 2.4);
  expect(agent.y).toBeGreaterThan(before + 15);
  for (let i = 0; i < 240; i++) pursue(agent, 150, 20, 1 / 60, 8);
  expect(agent.y).toBeCloseTo(20, 4);
});

it("leaves distant agents alone and gives faster approaches more force", () => {
  const slow = { x: 20, y: 20, vx: 0, vy: 0 }, fast = { ...slow }, far = { ...slow, y: 200 };
  const from = { x: 0, y: 0 }, to = { x: 30, y: 0 };
  expect(flickAway(far, from, to, 1500)).toBe(false);
  expect(far.vx).toBe(0); expect(far.vy).toBe(0);
  flickAway(slow, from, to, 100); flickAway(fast, from, to, 1500);
  expect(fast.vy).toBeGreaterThan(slow.vy);
});

it("handles direct hits without invalid numbers or runaway velocity", () => {
  const agent = { x: 0, y: 0, vx: 0, vy: 0 };
  for (let i = 0; i < 100; i++) flickAway(agent, { x: 0, y: 0 }, { x: 0, y: 0 }, 100000);
  expect(Number.isFinite(agent.vx)).toBe(true);
  expect(Number.isFinite(agent.vy)).toBe(true);
  expect(Math.hypot(agent.vx, agent.vy)).toBeLessThanOrEqual(1500.001);
});

/** A loose circular flock with three soft bulges and individual radial drift. */
export function swarmOrbit(index: number, count: number, time: number, radius: number) {
  const phase = index * 2.39996;
  const angle = index / count * Math.PI * 2 + time * .0004;
  const rotation = time * .00017;
  const drift = Math.sin(phase + time * .0011) * .055;
  const breathing = Math.sin(time * .00055) * .025;
  const distance = radius * (.82 + .13 * Math.cos(3 * (angle - rotation)) + drift + breathing);
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
  };
}

export type SwarmAgent = { x: number; y: number; vx: number; vy: number };
type Point = { x: number; y: number };

/** Sweep the pointer's entire path so a quick flick cannot jump over an agent. */
export function flickAway(agent: SwarmAgent, from: Point, to: Point, speed: number) {
  const sx = to.x - from.x, sy = to.y - from.y;
  const lengthSquared = sx * sx + sy * sy;
  const along = lengthSquared ? Math.max(0, Math.min(1, ((agent.x - from.x) * sx + (agent.y - from.y) * sy) / lengthSquared)) : 0;
  const dx = agent.x - (from.x + sx * along), dy = agent.y - (from.y + sy * along);
  const distance = Math.hypot(dx, dy);
  const radius = 64;
  if (distance >= radius) return false;
  const length = Math.sqrt(lengthSquared);
  // A direct hit takes a perpendicular exit instead of dividing by zero.
  const nx = distance > .01 ? dx / distance : length ? -sy / length : 1;
  const ny = distance > .01 ? dy / distance : length ? sx / length : 0;
  const impulse = (420 + Math.min(speed, 1800) * .45) * (1 - distance / radius);
  agent.vx += nx * impulse + (length ? sx / length * impulse * .22 : 0);
  agent.vy += ny * impulse + (length ? sy / length * impulse * .22 : 0);
  const velocity = Math.hypot(agent.vx, agent.vy);
  if (velocity > 1500) { agent.vx *= 1500 / velocity; agent.vy *= 1500 / velocity; }
  return true;
}

/** Damped pursuit preserves momentum when the target moves, without frame-rate-dependent easing. */
export function pursue(agent: SwarmAgent, x: number, y: number, dt: number, response: number) {
  const decay = Math.exp(-response * dt);
  const dx = agent.x - x, dy = agent.y - y;
  const cx = agent.vx + response * dx, cy = agent.vy + response * dy;
  agent.x = x + (dx + cx * dt) * decay;
  agent.y = y + (dy + cy * dt) * decay;
  agent.vx = (agent.vx - response * cx * dt) * decay;
  agent.vy = (agent.vy - response * cy * dt) * decay;
}

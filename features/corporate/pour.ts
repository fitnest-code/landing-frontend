/** Solid circles poured into a box. Lengths are parts of the box's width, y grows upwards from its floor. */

export const CIRCLES = 10;
/** Three fit side by side with a little room to move. */
export const RADIUS = 0.158;
export const FRAMES_PER_SECOND = 60;

/** Where a circle is at one moment; the angle is in radians. */
export type Pose = { x: number; y: number; angle: number };
type Ball = Pose & { vx: number; vy: number; spin: number };

const STEPS_PER_FRAME = 8;
const DT = 1 / FRAMES_PER_SECOND / STEPS_PER_FRAME;
const GRAVITY = 4.2;
const BOUNCE = 0.42;
/** Slower hits than this do not bounce, or the pile would never come to rest. */
const REST_SPEED = 0.12;
const FRICTION = 0.25;
const SOLVER_ROUNDS = 12;
const MAX_FRAMES = FRAMES_PER_SECOND * 8;

/** Pushes a ball away from what it touches along (nx, ny), which points at the ball. `share` is 1 against a wall, 0.5 against another ball. */
const bounce = (ball: Ball, other: Ball | null, nx: number, ny: number, depth: number) => {
  const share = other ? 0.5 : 1;
  ball.x += nx * depth * share;
  ball.y += ny * depth * share;
  if (other) {
    other.x -= nx * depth * share;
    other.y -= ny * depth * share;
  }

  const vx = ball.vx - (other?.vx ?? 0);
  const vy = ball.vy - (other?.vy ?? 0);
  const towards = vx * nx + vy * ny;
  if (towards >= 0) return;
  const push = -(1 + (towards < -REST_SPEED ? BOUNCE : 0)) * towards * share;
  // The surfaces rub, which is what makes the circles roll.
  const slide = -vx * ny + vy * nx - (ball.spin + (other?.spin ?? 0)) * RADIUS;
  const rub = Math.max(-FRICTION * push, Math.min(FRICTION * push, (-slide * share) / 3));

  ball.vx += nx * push - ny * rub;
  ball.vy += ny * push + nx * rub;
  ball.spin -= (2 * rub) / RADIUS;
  if (other) {
    other.vx -= nx * push - ny * rub;
    other.vy -= ny * push + nx * rub;
    other.spin -= (2 * rub) / RADIUS;
  }
};

/** The whole fall, frame by frame, until the pile rests. The same `seed` always gives the same fall. Every circle ends upright, so its logo can be read. */
export const pour = (seed: number): Pose[][] => {
  let state = seed;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;

  const balls: Ball[] = Array.from({ length: CIRCLES }, (_, index) => ({
    x: RADIUS + random() * (1 - 2 * RADIUS),
    // One above another, so they arrive as a stream.
    y: 1.7 + index * RADIUS * 2.6,
    vx: (random() - 0.5) * 0.5,
    vy: 0,
    angle: 0,
    spin: 0,
  }));

  const frames: Pose[][] = [];
  let still = 0;
  while (frames.length < MAX_FRAMES && still < 10) {
    for (let step = 0; step < STEPS_PER_FRAME; step++) {
      for (const ball of balls) {
        ball.vy -= GRAVITY * DT;
        ball.x += ball.vx * DT;
        ball.y += ball.vy * DT;
        ball.angle += ball.spin * DT;
      }
      for (let round = 0; round < SOLVER_ROUNDS; round++) {
        balls.forEach((ball, index) => {
          for (const other of balls.slice(index + 1)) {
            const dx = ball.x - other.x;
            const dy = ball.y - other.y;
            const distance = Math.hypot(dx, dy) || 1e-6;
            if (distance < RADIUS * 2) bounce(ball, other, dx / distance, dy / distance, RADIUS * 2 - distance);
          }
          if (ball.y < RADIUS) bounce(ball, null, 0, 1, RADIUS - ball.y);
          if (ball.x < RADIUS) bounce(ball, null, 1, 0, RADIUS - ball.x);
          if (ball.x > 1 - RADIUS) bounce(ball, null, -1, 0, ball.x - 1 + RADIUS);
        });
      }
    }
    const previous = frames.at(-1);
    frames.push(balls.map(({ x, y, angle }) => ({ x, y, angle })));
    const moved = previous ? Math.max(...balls.map((ball, i) => Math.hypot(ball.x - previous[i].x, ball.y - previous[i].y))) : 1;
    still = moved < 0.0004 ? still + 1 : 0;
  }

  const end = frames[frames.length - 1].map(({ angle }) => angle);
  return frames.map((poses) => poses.map((pose, i) => ({ ...pose, angle: pose.angle - end[i] })));
};

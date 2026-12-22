export const width = 640;
export const height = 360;
export const ground = 323;
export const sling = { x: 110, y: 267 };
export const radius = 13;
export const gravity = 400;

export type Point = { x: number; y: number };
type Block = Point & { width: number; height: number; material: 'glass' | 'wood' };
type Aim = { angle: number; power: number };
type Level = {
  name: string;
  shots: number;
  targetRadius: number;
  guideDots: number;
  targets: Point[];
  blocks: Block[];
};

export function launchVelocity({ angle, power }: Aim): Point {
  const radians = angle * Math.PI / 180;
  const speed = power * 5.5;
  return { x: Math.cos(radians) * speed, y: -Math.sin(radians) * speed };
}

function trajectoryY(velocity: Point, x: number) {
  const time = (x - sling.x) / velocity.x;
  return sling.y + velocity.y * time + gravity * time ** 2 / 2;
}

export function buildLevel(index: number) {
  // A fixed seed gives each numbered level the same layout on every visit.
  let seed = index + 415;
  function randomInt(min: number, max: number) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return min + Math.floor(seed / 2 ** 32 * (max - min + 1));
  }

  const tier = Math.floor(index / 20);
  const shotsNeeded = 2 + tier;
  const targetCount = shotsNeeded + (index < 10 ? 0 : 1 + Math.floor(index / 45));
  const targets: Point[] = [];
  const solution: Aim[] = [];
  const corridors: { velocity: Point; endX: number }[] = [];

  // Place targets along known shots, then put obstacles outside those flight paths.
  while (solution.length < shotsNeeded) {
    const aim = { angle: randomInt(10, 47), power: randomInt(66, 100) };
    const velocity = launchVelocity(aim);
    const x = randomInt(240 + tier * 12, 600);
    const y = trajectoryY(velocity, x);
    if (y < 50 || y > 292 || targets.some(target => Math.hypot(target.x - x, target.y - y) < 55)) continue;

    targets.push({ x, y });
    solution.push(aim);
    corridors.push({ velocity, endX: x });
  }

  while (targets.length < targetCount) {
    const corridor = corridors[randomInt(0, corridors.length - 1)];
    const x = randomInt(190, Math.max(191, corridor.endX - 52));
    const y = trajectoryY(corridor.velocity, x);
    if (y < 50 || y > 292 || targets.some(target => Math.hypot(target.x - x, target.y - y) < 43)) continue;
    targets.push({ x, y });
  }

  const blocks: Block[] = [];
  for (let attempt = 0; attempt < 240 && blocks.length < 1 + tier * 2 + index % 2; attempt++) {
    const vertical = randomInt(0, 2) === 0;
    const block: Block = {
      x: randomInt(215, 572),
      y: randomInt(54, 263),
      width: vertical ? 14 : randomInt(31, 57),
      height: vertical ? randomInt(29, 55) : 10,
      material: randomInt(0, 2) < (tier > 2 ? 2 : 1) ? 'wood' : 'glass',
    };
    const overlaps = blocks.some(other => block.x < other.x + other.width + 8 && block.x + block.width + 8 > other.x &&
      block.y < other.y + other.height + 8 && block.y + block.height + 8 > other.y);
    if (overlaps) continue;

    const blocksSolution = corridors.some(({ velocity, endX }) => {
      for (let x = block.x - 20; x <= Math.min(endX + 16, block.x + block.width + 20); x += 3) {
        const y = trajectoryY(velocity, x);
        if (y > block.y - 22 && y < block.y + block.height + 22) return true;
      }
      return false;
    });
    if (!blocksSolution) blocks.push(block);
  }

  const level: Level = {
    name: ['Workshop', 'Rooftop Relay', 'Kotlin Foundry', 'Bytecode Vault', 'Compiler Tower'][tier],
    shots: shotsNeeded + Math.max(0, 2 - Math.floor(index / 35)),
    targetRadius: 19 - tier * 2,
    guideDots: 14 - tier * 2,
    targets,
    blocks,
  };
  return { level, solution };
}

export const levels = Array.from({ length: 100 }, (_, index) => buildLevel(index).level);

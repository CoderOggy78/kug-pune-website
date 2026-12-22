import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import './kotlin-bird.css';

import { gravity, ground, height, launchVelocity, levels, radius, sling, width } from './kotlinBirdLevels';
import type { Point } from './kotlinBirdLevels';

type Fragment = { pos: Point; velocity: Point; color: string; life: number };
type Shot = { pos: Point; velocity: Point; rebounds: number };
const blockColors = { glass: '#7be0dc', wood: '#ce9668' };

function burst(fragments: Fragment[], pos: Point, color: string) {
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    fragments.push({ pos: { ...pos }, velocity: { x: Math.cos(angle) * 76, y: Math.sin(angle) * 92 - 42 }, color, life: .58 });
  }
}

export function KotlinBirdPage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ id: number; start: Point } | null>(null);
  const flight = useRef<Shot | null>(null);
  const damage = useRef(new Set<number>());
  const fragments = useRef<Fragment[]>([]);
  const pull = useRef<Point | null>(null);
  const [level, setLevel] = useState(0);
  const [remaining, setRemaining] = useState(levels[0].shots);
  const [hits, setHits] = useState<number[]>([]);
  const [flying, setFlying] = useState(false);
  const [angle, setAngle] = useState(42);
  const [power, setPower] = useState(68);
  const info = useRef({ level, hits, angle, power, remaining });
  useEffect(() => { info.current = { level, hits, angle, power, remaining }; }, [level, hits, angle, power, remaining]);

  function launch(degrees = angle, strength = power) {
    if (flight.current || remaining === 0 || hits.length === levels[level].targets.length) return;
    flight.current = {
      pos: { ...sling },
      rebounds: 0,
      velocity: launchVelocity({ angle: degrees, power: strength }),
    };
    setRemaining(n => n - 1);
    setFlying(true);
  }

  function reset(nextLevel: number) {
    drag.current = null;
    flight.current = null;
    damage.current.clear();
    fragments.current = [];
    pull.current = null;
    setLevel(nextLevel);
    setRemaining(levels[nextLevel].shots);
    setHits([]);
    setFlying(false);
  }

  function point(event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * width / rect.width, y: (event.clientY - rect.top) * height / rect.height };
  }

  function aim(event: PointerEvent<HTMLCanvasElement>) {
    if (drag.current?.id !== event.pointerId) return;
    const end = point(event);
    const dx = Math.max(0, drag.current.start.x - end.x);
    const dy = Math.max(0, end.y - drag.current.start.y);
    const degrees = Math.round(Math.max(5, Math.min(85, Math.atan2(dy, dx) * 180 / Math.PI)));
    const strength = Math.round(Math.min(100, Math.hypot(dx, dy) * 1.5));
    const distance = strength * .42;
    const radians = degrees * Math.PI / 180;
    pull.current = { x: sling.x - Math.cos(radians) * distance, y: sling.y + Math.sin(radians) * distance };
    setAngle(degrees);
    setPower(Math.max(12, strength));
    return { degrees, strength };
  }

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!context) return;
    const sprite = new Image();
    sprite.src = '/assets/pune-buddy.png';
    let frame = 0;
    let lastTime = 0;

    function draw(time: number) {
      if (!context) return;
      const elapsed = lastTime ? Math.min((time - lastTime) / 1000, 1 / 30) : 0;
      lastTime = time;
      const current = info.current;
      const { targets, blocks, targetRadius, guideDots } = levels[current.level];
      const shot = flight.current;
      if (shot) {
        shot.pos.x += shot.velocity.x * elapsed;
        shot.pos.y += shot.velocity.y * elapsed + gravity * elapsed ** 2 / 2;
        shot.velocity.y += gravity * elapsed;
        blocks.forEach((block, index) => {
          if (damage.current.has(index)) return;
          const x = Math.max(block.x, Math.min(shot.pos.x, block.x + block.width));
          const y = Math.max(block.y, Math.min(shot.pos.y, block.y + block.height));
          if (Math.hypot(x - shot.pos.x, y - shot.pos.y) > radius) return;
          damage.current.add(index);
          burst(fragments.current, { x, y }, blockColors[block.material]);
          shot.velocity.x *= block.material === 'wood' ? .58 : .86;
          shot.velocity.y *= block.material === 'wood' ? -.32 : .86;
        });
        targets.forEach((target, index) => {
          if (!current.hits.includes(index) && Math.hypot(target.x - shot.pos.x, target.y - shot.pos.y) < radius + targetRadius) {
            current.hits = [...current.hits, index];
            burst(fragments.current, target, '#cfacff');
            setHits(current.hits);
          }
        });
        if (shot.pos.y >= ground - radius && shot.rebounds < 1 && shot.velocity.y > 100) {
          shot.pos.y = ground - radius;
          shot.velocity.y *= -.34;
          shot.velocity.x *= .65;
          shot.rebounds++;
          burst(fragments.current, { x: shot.pos.x, y: ground }, '#b08fe0');
        }
        if (shot.pos.x > width + radius || shot.pos.y > ground - radius || current.hits.length === targets.length) {
          flight.current = null;
          setFlying(false);
        }
      }

      context.fillStyle = '#080808';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#2d263a';
      for (let x = 14; x < width; x += 18) {
        for (let y = 14; y < ground; y += 18) context.fillRect(x, y, 1.5, 1.5);
      }
      context.fillStyle = '#211933';
      context.fillRect(0, ground, width, height - ground);
      context.fillStyle = '#a788f6';
      context.fillRect(0, ground, width, 2);

      if (!shot && current.remaining && current.hits.length < targets.length) {
        const velocity = launchVelocity(current);
        context.fillStyle = '#8f80ad';
        for (let i = 1; i <= guideDots; i++) {
          const step = i * .075;
          const x = sling.x + velocity.x * step;
          const y = sling.y + velocity.y * step + gravity * step ** 2 / 2;
          if (y > ground) break;
          context.fillRect(x, y, 3, 3);
        }
      }

      blocks.forEach((block, index) => {
        if (damage.current.has(index)) return;
        const material = context.createLinearGradient(block.x, block.y, block.x, block.y + block.height);
        material.addColorStop(0, blockColors[block.material]);
        material.addColorStop(1, block.material === 'wood' ? '#634539' : '#2c626b');
        context.fillStyle = material;
        context.fillRect(block.x, block.y, block.width, block.height);
        context.strokeStyle = block.material === 'wood' ? '#edbc8c' : '#c5ffff';
        context.lineWidth = 1;
        context.strokeRect(block.x + .5, block.y + .5, block.width - 1, block.height - 1);
      });

      targets.forEach(({ x, y }, index) => {
        const hit = current.hits.includes(index);
        context.save();
        context.translate(x, y);
        context.rotate(Math.PI / 4);
        const size = targetRadius * .8;
        const face = context.createLinearGradient(-size, -size, size, size);
        face.addColorStop(0, hit ? '#332943' : '#ead4ff');
        face.addColorStop(1, hit ? '#1e1729' : '#9c75f6');
        context.fillStyle = face;
        context.fillRect(-size, -size, size * 2, size * 2);
        context.strokeStyle = hit ? '#514466' : '#e5c8ff';
        context.lineWidth = 1;
        context.strokeRect(-size + 2, -size + 2, size * 2 - 4, size * 2 - 4);
        context.restore();
        context.fillStyle = hit ? '#b9a9cf' : '#211537';
        context.font = `bold ${Math.max(10, targetRadius - 3)}px monospace`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(hit ? '✓' : 'K', x, y);
      });

      context.strokeStyle = '#ba9afa';
      context.lineWidth = 5;
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(sling.x, ground);
      context.lineTo(sling.x, sling.y + 9);
      context.lineTo(sling.x - 15, sling.y - 12);
      context.moveTo(sling.x, sling.y + 9);
      context.lineTo(sling.x + 15, sling.y - 12);
      context.stroke();
      if (!shot) {
        const pocket = pull.current || sling;
        context.strokeStyle = '#f5a87e';
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(sling.x - 15, sling.y - 12);
        context.lineTo(pocket.x, pocket.y);
        context.lineTo(sling.x + 15, sling.y - 12);
        context.stroke();
      }
      const { x, y } = shot?.pos || pull.current || sling;
      if (sprite.complete && sprite.naturalWidth) {
        context.drawImage(sprite, 177, 25, 132, 158, x - 15, y - 20, 30, 36);
      } else {
        context.fillStyle = '#a98aff';
        context.fillRect(x - 10, y - 10, 20, 20);
      }
      fragments.current = fragments.current.filter(fragment => fragment.life > 0);
      for (const fragment of fragments.current) {
        fragment.life -= elapsed;
        fragment.velocity.y += gravity * elapsed;
        fragment.pos.x += fragment.velocity.x * elapsed;
        fragment.pos.y += fragment.velocity.y * elapsed;
        context.globalAlpha = Math.max(0, fragment.life / .58);
        context.fillStyle = fragment.color;
        context.fillRect(fragment.pos.x, fragment.pos.y, 3, 3);
      }
      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  const cleared = hits.length === levels[level].targets.length;
  const exhausted = !cleared && !flying && remaining === 0;
  return (
    <div className="flappy-page">
      <header className="flappy-header">
        <h1>Kotlin Bird</h1>
        <span>Level {level + 1}/{levels.length} · {levels[level].name} · {hits.length}/{levels[level].targets.length} targets</span>
      </header>
      <div className="bird-lineup" aria-label={`${remaining} of ${levels[level].shots} shots left`}>
        {Array.from({ length: levels[level].shots }, (_, index) =>
          <span key={index} className={index < remaining ? undefined : 'used'} aria-hidden="true"/>)}
        <span className="bird-shots-label" aria-hidden="true">{remaining} left</span>
      </div>
      <div className="flappy-stage kotlin-bird-stage">
        <canvas ref={canvas} width={width} height={height} role="img" aria-label="Kotlin Bird target field"
          onPointerDown={event => {
            const start = point(event);
            if (!event.isPrimary || event.button !== 0 || flying || cleared || exhausted ||
                Math.hypot(start.x - sling.x, start.y - sling.y) > 35) return;
            drag.current = { id: event.pointerId, start };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={aim}
          onPointerUp={event => {
            const shot = aim(event);
            if (!shot) return;
            drag.current = null;
            pull.current = null;
            if (shot.strength >= 12) launch(shot.degrees, shot.strength);
          }}
          onLostPointerCapture={() => { drag.current = null; pull.current = null; }}/>
        {(cleared || exhausted) && <div className="flappy-overlay">
          <span role="status">{cleared ? (level === levels.length - 1 ? 'All 100 levels cleared' : 'Level cleared') : 'Out of shots'}</span>
          <button onClick={() => reset(cleared ? (level + 1) % levels.length : level)}>
            {cleared && level < levels.length - 1 ? 'Next level' : 'Play again'}
          </button>
        </div>}
      </div>
      <p id="bird-controls">Pull the buddy down and left, then release. Clear every Kotlin target before you run out of birds.</p>
      <div className="bird-controls">
        <label>Angle <output>{angle}°</output><input type="range" min="5" max="85" value={angle}
          onChange={event => setAngle(Number(event.target.value))}/></label>
        <label>Power <output>{power}%</output><input type="range" min="12" max="100" value={Math.max(12, power)}
          onChange={event => setPower(Number(event.target.value))}/></label>
        <button onClick={() => launch(angle, Math.max(12, power))} disabled={flying || cleared || exhausted}>Launch</button>
        <button onClick={() => reset(level)}>Reset</button>
      </div>
    </div>
  );
}

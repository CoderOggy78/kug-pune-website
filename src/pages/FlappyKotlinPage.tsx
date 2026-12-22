import { useEffect, useRef, useState } from 'react';
import './flappy-kotlin.css';

const width = 520;
const height = 340;
const buddyX = 106;
const buddyRadius = 12;
const gateWidth = 38;
const gateGap = 116;
const speed = 148;

type Phase = 'ready' | 'playing' | 'over';
type Gate = { x: number; gapY: number; passed: boolean };

function newRun() {
  return {
    y: height / 2,
    velocity: 0,
    score: 0,
    gates: [{ x: width - 20, gapY: height / 2, passed: false }] as Gate[],
  };
}

export function FlappyKotlinPage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const run = useRef(newRun());
  const phase = useRef<Phase>('ready');
  const [view, setView] = useState<Phase>('ready');
  const [score, setScore] = useState(0);

  function flap() {
    if (phase.current !== 'playing') {
      run.current = newRun();
      phase.current = 'playing';
      setScore(0);
      setView('playing');
    }
    run.current.velocity = -247;
  }

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!context) return;

    const buddy = new Image();
    buddy.src = '/assets/pune-buddy.png';
    let frame = 0;
    let lastTime = 0;
    const ink = context.createLinearGradient(0, 0, width, height);
    ink.addColorStop(0, '#b48dff');
    ink.addColorStop(0.52, '#8b5cf6');
    ink.addColorStop(1, '#f28bb8');

    function tick(time: number) {
      if (!context) return;
      const elapsed = lastTime ? Math.min((time - lastTime) / 1000, 1 / 30) : 0;
      lastTime = time;
      const game = run.current;

      if (phase.current === 'playing') {
        game.velocity += 740 * elapsed;
        game.y += game.velocity * elapsed;
        let crash = game.y < buddyRadius || game.y > height - buddyRadius;

        for (const gate of game.gates) {
          gate.x -= speed * elapsed;
          const overlaps = gate.x < buddyX + buddyRadius && gate.x + gateWidth > buddyX - buddyRadius;
          if (overlaps && Math.abs(game.y - gate.gapY) + buddyRadius > gateGap / 2) crash = true;
          if (!crash && !gate.passed && gate.x + gateWidth < buddyX - buddyRadius) {
            gate.passed = true;
            setScore(++game.score);
          }
        }

        const lastGate = game.gates[game.gates.length - 1];
        if (lastGate.x < width - 182) {
          const gapY = Math.max(90, Math.min(height - 90, lastGate.gapY + (Math.random() - 0.5) * 144));
          game.gates.push({ x: width, gapY, passed: false });
        }
        game.gates = game.gates.filter(gate => gate.x + gateWidth > 0);

        if (crash) {
          phase.current = 'over';
          setView('over');
        }
      }

      context.fillStyle = '#080808';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#282035';
      for (let x = 12; x < width; x += 16) {
        for (let y = 12; y < height; y += 16) context.fillRect(x, y, 1.5, 1.5);
      }

      for (const gate of game.gates) {
        const top = gate.gapY - gateGap / 2;
        const bottom = gate.gapY + gateGap / 2;
        context.fillStyle = ink;
        context.fillRect(gate.x, 0, gateWidth, top);
        context.fillRect(gate.x, bottom, gateWidth, height - bottom);
        context.fillStyle = '#221634';
        context.font = 'bold 20px monospace';
        context.fillText('}', gate.x + 13, top - 12);
        context.fillText('{', gate.x + 13, bottom + 26);
      }

      context.save();
      context.translate(buddyX, game.y);
      context.rotate(Math.max(-0.22, Math.min(0.45, game.velocity / 980)));
      if (buddy.complete && buddy.naturalWidth) {
        context.drawImage(buddy, 177, 25, 132, 158, -17, -20, 34, 41);
      } else {
        context.fillStyle = '#a98aff';
        context.fillRect(-11, -11, 22, 22);
      }
      context.restore();
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="flappy-page">
      <header className="flappy-header">
        <h1>Flappy Kotlin</h1>
        <span aria-live={view === 'over' ? 'polite' : 'off'}>Score <strong>{score}</strong></span>
      </header>
      <button type="button" className="flappy-stage" onClick={flap}
        onKeyDown={event => {
          if (event.key === 'ArrowUp' || event.code === 'Space') {
            event.preventDefault();
            if (!event.repeat) flap();
          }
        }}
        aria-label={view === 'playing' ? 'Flap' : view === 'ready' ? 'Start Flappy Kotlin' : 'Play again'}
        aria-describedby="flappy-controls">
        <canvas ref={canvas} width={width} height={height} aria-hidden="true"/>
        {view !== 'playing' && <span className="flappy-overlay">
          {view === 'over' && <span role="status">Run over · {score} {score === 1 ? 'gate' : 'gates'}</span>}
          <strong>{view === 'ready' ? 'Start game' : 'Play again'}</strong>
        </span>}
      </button>
      <p id="flappy-controls">Tap, click, or press Space or ↑ to flap. Clear a gate to score a point.</p>
    </div>
  );
}

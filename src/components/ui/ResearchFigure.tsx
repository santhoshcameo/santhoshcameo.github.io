'use client';

import { useEffect, useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from 'react-icons/fi';

const figures = ['Federated learning', 'Knowledge graphs', 'Model memorization'];
const nodes = [[-164, 50, 28], [-90, -112, -48], [108, -130, 38], [175, 40, -32], [56, 136, 54], [-30, 6, 82]];
const routes = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 5], [5, 3], [5, 4]];

// Sweep elliptical cross-sections around a closed curve to draw a wire sculpture.
const contours = figures.map((_, variant) =>
  Array.from({ length: 128 }, (_, i) => {
    const angle = i * Math.PI / 64;
    const wave = Math.sin(3 * angle + .6);
    const radius = 124 + 18 * wave;
    const turn = i * 360 / 128 + variant * 35;
    return {
      x: [radius * Math.cos(angle), 126 * Math.sin(2 * angle), 106 * Math.cos(3 * angle)][variant],
      y: [radius * Math.sin(angle) * .83, 94 * Math.sin(angle), 98 * Math.sin(2 * angle)][variant],
      z: 54 * Math.sin(2 * angle + variant),
      rx: 65 + 24 * wave,
      ry: 37 + 14 * Math.cos(angle * 2),
      phase: 3 * angle,
      turn,
      cos: Math.cos(turn * Math.PI / 180),
      sin: Math.sin(turn * Math.PI / 180),
    };
  })
);

function routeTransform(x: number, y: number, dx: number, dy: number) {
  return `translate(${x} ${y}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`;
}

function Sculpture({ variant, running }: { variant: number; running: boolean }) {
  const root = useRef<SVGGElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const group = root.current;
    if (!group || !running) return;

    const rings = group.querySelectorAll('ellipse');
    const points = group.querySelectorAll<SVGGElement>('.vertex');
    const paths = Array.from(group.querySelectorAll<SVGGElement>('.route'), path => ({
      path, lines: path.querySelectorAll('line'),
    }));
    let frame: number;
    let last = performance.now();

    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (now - last < 1000 / 32) return;
      elapsed.current += Math.min(now - last, 80) / 1000;
      last = now;
      const t = elapsed.current;
      const yaw = .48 * Math.sin(t * 1.05);
      const pitch = .34 * Math.sin(t * 1.5);
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cx = Math.cos(pitch), sx = Math.sin(pitch);

      // Rotate about two axes, then project toward a camera on the positive Z axis.
      function project(x: number, y: number, z: number) {
        const depth = z * cy - x * sy;
        const scale = 742 / (800 - depth * cx - y * sx);
        return [(x * cy + z * sy) * scale, (y * cx - depth * sx) * scale, scale];
      }

      rings.forEach((ring, i) => {
        const model = contours[variant][i];
        const [x, y, scale] = project(model.x, model.y, model.z + 14 * Math.sin(model.phase + t));
        const c = model.cos * scale, s = model.sin * scale;
        const a = cy * c, b = sx * sy * c + cx * s;
        const d = -cy * s, e = cx * c - sx * sy * s;
        ring.setAttribute('transform', `matrix(${a} ${b} ${d} ${e} ${x} ${y})`);
        ring.style.opacity = String(Math.min(1, .78 + (scale - .95) * 3));
      });

      const projected = nodes.map(([x, y, z]) => project(x, y, z));
      projected.forEach(([x, y, scale], i) => {
        points[i].setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
      });
      paths.forEach(({ path, lines }, i) => {
        const [from, to] = routes[i];
        const [x, y] = projected[from];
        const [endX, endY] = projected[to];
        path.setAttribute('transform', routeTransform(x, y, endX - x, endY - y));
        const length = String(Math.hypot(endX - x, endY - y));
        lines.forEach(line => line.setAttribute('x2', length));
      });
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [running, variant]);

  return (
    <g ref={root} fill="none" stroke="currentColor" strokeWidth="1.15">
      {contours[variant].map(({ x, y, rx, ry, turn }, i) => (
        <ellipse key={i} rx={rx} ry={ry} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${turn})`} />
      ))}
      {routes.map(([from, to], i) => {
        const [x, y] = nodes[from];
        const dx = nodes[to][0] - x, dy = nodes[to][1] - y;
        const length = Math.hypot(dx, dy);
        return (
          <g className="route" key={i} stroke="var(--signal)" strokeLinecap="round"
            transform={routeTransform(x, y, dx, dy)}>
            <line x2={length} strokeWidth="1.5" strokeDasharray="4 5" />
            <g className="packet" strokeDasharray="6 94" style={{ animationDelay: `${-i * .37}s` }}>
              <line x2={length} pathLength="100" strokeWidth="12" opacity=".22" />
              <line x2={length} pathLength="100" strokeWidth="6" />
              <line x2={length} pathLength="100" strokeWidth="2" stroke="#fff3ce" />
            </g>
          </g>
        );
      })}
      {nodes.map(([x, y], i) => (
        <g key={i} className="vertex" transform={`translate(${x} ${y})`}>
          <circle r={i === 5 ? 10 : 7} fill="var(--signal)" stroke="var(--paper)" strokeWidth="3" />
          <circle cx="-1.5" cy="-1.5" r="1.7" fill="#fff3ce" stroke="none" />
        </g>
      ))}
    </g>
  );
}

export default function ResearchFigure() {
  const [slide, setSlide] = useState({ index: 0, previous: -1, direction: 1 });
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(figure.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => motion.removeEventListener('change', syncMotion);
  }, []);

  function advance(direction: number) {
    setSlide(({ index }) => ({
      index: (index + direction + figures.length) % figures.length,
      previous: index,
      direction,
    }));
  }

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setTimeout(() => advance(1), 6000);
    return () => window.clearTimeout(timer);
  }, [playing, visible, slide.index]);

  return (
    <figure ref={figure} className="research-figure" data-playing={playing && visible} data-direction={slide.direction}>
      <svg viewBox="-240 -210 480 420" aria-hidden="true">
        <g stroke="currentColor" opacity=".35" fill="none">
          <circle r="186" strokeDasharray="2 6" />
          <path d="M-228 0H228M0 -206V206" strokeDasharray="3 5" />
          <path d="M-224 -190h16m-8 -8v16 M224 -190h-16m8 -8v16 M-224 190h16m-8 -8v16 M224 190h-16m8 -8v16" />
        </g>
        {[slide.previous, slide.index].map(index => index >= 0 && (
          <g key={index} className={index === slide.index ? 'entering' : 'leaving'}>
            <Sculpture variant={index} running={playing && visible && index === slide.index} />
          </g>
        ))}
      </svg>
      <figcaption>
        <span aria-live={playing ? 'off' : 'polite'}>{figures[slide.index]}</span>
        <button className="icon-button" aria-label={playing ? 'Pause illustrations' : 'Play illustrations'}
          onClick={() => setPlaying(!playing)}>{playing ? <FiPause /> : <FiPlay />}</button>
        <button className="icon-button" aria-label="Previous illustration"
          onClick={() => advance(-1)}><FiArrowLeft /></button>
        <button className="icon-button" aria-label="Next illustration"
          onClick={() => advance(1)}><FiArrowRight /></button>
      </figcaption>
    </figure>
  );
}

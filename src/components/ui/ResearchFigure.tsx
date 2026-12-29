'use client';

import { useEffect, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from 'react-icons/fi';

const figures = ['Federated learning', 'Knowledge graphs', 'Model memorization'];
const nodes = [[-164, 50], [-90, -112], [108, -130], [175, 40], [56, 136], [-30, 6]];

// Sweep elliptical cross-sections around a closed curve to draw a wire sculpture.
function Contours({ variant }: { variant: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.15">
      {Array.from({ length: 128 }, (_, i) => {
        const t = i * Math.PI / 64;
        const wave = Math.sin(3 * t + 0.6);
        const radius = 124 + 18 * wave;
        const x = [radius * Math.cos(t), 126 * Math.sin(2 * t), 106 * Math.cos(3 * t)][variant];
        const y = [radius * Math.sin(t) * 0.83, 94 * Math.sin(t), 98 * Math.sin(2 * t)][variant];
        return (
          <ellipse key={i} rx={65 + 24 * wave} ry={37 + 14 * Math.cos(t * 2)}
            transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${i * 360 / 128 + variant * 35})`} />
        );
      })}
    </g>
  );
}

export default function ResearchFigure() {
  const [slide, setSlide] = useState({ index: 0, previous: -1, direction: 1 });
  const [playing, setPlaying] = useState(false);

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
    if (!playing) return;
    const timer = window.setTimeout(() => advance(1), 6000);
    return () => window.clearTimeout(timer);
  }, [playing, slide.index]);

  return (
    <figure className="research-figure" data-playing={playing} data-direction={slide.direction}>
      <svg viewBox="-240 -210 480 420" aria-hidden="true">
        <g stroke="currentColor" opacity=".35" fill="none">
          <circle r="186" strokeDasharray="2 6" />
          <path d="M-228 0H228M0 -206V206" strokeDasharray="3 5" />
          <path d="M-224 -190h16m-8 -8v16 M224 -190h-16m8 -8v16 M-224 190h16m-8 -8v16 M224 190h-16m8 -8v16" />
        </g>
        {[slide.previous, slide.index].map(index => index >= 0 && (
          <g key={index} className={index === slide.index ? 'entering' : 'leaving'}>
            <g className="sculpture">
              <Contours variant={index} />
              <path d="M-164 50L-90 -112L108 -130L175 40L56 136Z M-90 -112L-30 6L175 40M-30 6L56 136"
                stroke="var(--signal)" fill="none" strokeWidth="1.5" strokeDasharray="5 4" />
              {nodes.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i === 5 ? 10 : 7} fill="var(--signal)" stroke="var(--paper)" strokeWidth="3" />
              ))}
            </g>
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

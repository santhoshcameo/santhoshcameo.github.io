'use client';

import { useState } from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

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
  const [index, setIndex] = useState(0);
  return (
    <figure className="research-figure">
      <svg viewBox="-240 -210 480 420" aria-hidden="true">
        <g stroke="currentColor" opacity=".35" fill="none">
          <circle r="186" strokeDasharray="2 6" />
          <path d="M-228 0H228M0 -206V206" strokeDasharray="3 5" />
          <path d="M-224 -190h16m-8 -8v16 M224 -190h-16m8 -8v16 M-224 190h16m-8 -8v16 M224 190h-16m8 -8v16" />
        </g>
        <g key={index} className="sculpture">
          <Contours variant={index} />
          <path d="M-164 50L-90 -112L108 -130L175 40L56 136Z M-90 -112L-30 6L175 40M-30 6L56 136"
            stroke="var(--signal)" fill="none" strokeWidth="1.5" strokeDasharray="5 4" />
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 5 ? 10 : 7} fill="var(--signal)" stroke="var(--paper)" strokeWidth="3" />
          ))}
        </g>
      </svg>
      <figcaption>
        <span aria-live="polite"><b className="micro">Fig. 0{index + 1}</b> {figures[index]}</span>
        <button className="icon-button" aria-label="Previous illustration"
          onClick={() => setIndex((index + figures.length - 1) % figures.length)}><FiArrowLeft /></button>
        <button className="icon-button" aria-label="Next illustration"
          onClick={() => setIndex((index + 1) % figures.length)}><FiArrowRight /></button>
      </figcaption>
    </figure>
  );
}

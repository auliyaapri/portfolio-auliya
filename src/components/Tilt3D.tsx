'use client';

import { useRef, type ReactNode } from 'react';

// Kartu yang miring 3D mengikuti kursor, dengan kilau cahaya
export default function Tilt3D({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div className={`[perspective:900px] ${className}`}>
      <div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        className="tilt-3d panel h-full rounded-xl"
      >
        {children}
        <span className="tilt-glare" aria-hidden="true" />
      </div>
    </div>
  );
}

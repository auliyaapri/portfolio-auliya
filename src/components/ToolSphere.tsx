'use client';

import { useEffect, useRef } from 'react';

type Tool = { name: string; abbr: string; color: string };

// Huruf gelap di atas warna cerah, putih di atas warna gelap, supaya selalu terbaca
const warnaHuruf = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? '#0b0c0e' : '#fff';
};

// Bola 3D berisi teknologi; berputar sendiri dan bisa diarahkan dengan kursor
export default function ToolSphere({ tools }: { tools: readonly Tool[] }) {
  const box = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const n = tools.length;
    // Titik tersebar merata di permukaan bola (spiral Fibonacci)
    const pts = tools.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n;
      const rad = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * rad, y, Math.sin(t) * rad] as const;
    });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ax = 0.3;
    let ay = 0;
    let vx = 0.002;
    let vy = 0.006;
    let raf = 0;
    let visible = true;

    const draw = () => {
      const R = el.clientWidth * 0.38;
      const cx = Math.cos(ax),
        sx = Math.sin(ax),
        cy = Math.cos(ay),
        sy = Math.sin(ay);
      pts.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y1 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const s = (z2 + 2) / 3; // skala kedalaman
        const li = items.current[i];
        if (!li) return;
        li.style.transform = `translate(-50%,-50%) translate3d(${x1 * R}px,${y1 * R}px,0) scale(${s})`;
        li.style.opacity = String(0.35 + 0.65 * ((z2 + 1) / 2));
        li.style.zIndex = String(Math.round(z2 * 100) + 100);
      });
    };

    const tick = () => {
      ax += vx;
      ay += vy;
      draw();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      vy = ((e.clientX - r.left) / r.width - 0.5) * 0.03;
      vx = -((e.clientY - r.top) / r.height - 0.5) * 0.03;
    };
    const onLeave = () => {
      vx = 0.002;
      vy = 0.006;
    };

    draw();
    if (reduce) return;
    // Hemat baterai: hanya animasi saat terlihat
    const io = new IntersectionObserver(([en]) => {
      visible = !!en?.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [tools]);

  return (
    <div ref={box} className="relative mx-auto aspect-square w-full max-w-[24rem]">
      <div
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--color-surface),var(--color-sage)_70%)] opacity-40"
        aria-hidden="true"
      />
      <ul aria-label="Teknologi yang dikuasai">
        {tools.map((t, i) => (
          <li
            key={t.name}
            ref={(node) => {
              items.current[i] = node;
            }}
            className="absolute top-1/2 left-1/2 flex items-center gap-1.5 rounded-full border border-line bg-surface py-1 pr-3 pl-1 text-xs whitespace-nowrap shadow-sm will-change-transform"
          >
            <span
              className="grid size-6 place-items-center rounded-full font-display text-[0.6875rem] font-bold"
              style={{ background: t.color, color: warnaHuruf(t.color) }}
            >
              {t.abbr}
            </span>
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { designs, remote } from "@/data/designs";
import Words from "./Words";

const EMBLEMS = ["mehendi", "haldi", "dhol", "lotus", "kalash", "turban", "mandap", "rose", "lamp"];
const TINTS = ["#fbe0a8", "#f6cfd4", "#cfe5e3", "#f9d6bf", "#dcd5ee", "#d9e6cc"];
type Tile = { src: string; tint?: string };
const emblem = (name: string, i: number): Tile => ({ src: remote(`invite-emblem-${name}.webp`), tint: TINTS[i % TINTS.length] });
const invites: Tile[] = designs.map((d) => ({ src: d.still }));
const weave = (a: Tile[], b: Tile[]) => a.flatMap((t, i) => (b[i] ? [t, b[i]] : [t]));
const ROWS = [weave(invites.slice(0, 6), EMBLEMS.slice(0, 5).map(emblem)), weave(invites.slice(6), EMBLEMS.slice(4).map(emblem))];

/** Two rows of tiles riding a wave past each other. */
export default function WaveSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const rows = [...el.querySelectorAll<HTMLElement>(".wave-row")].map((row) => [...row.children] as HTMLElement[]);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, at = 0, last = 0, lastY = window.scrollY, push = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      push += (window.scrollY - lastY) * 0.5; lastY = window.scrollY; push *= Math.exp(-dt * 4);
      at += dt * (46 + Math.abs(push) * 1.4);
      const W = el.clientWidth, step = rows[0][0].offsetWidth * 1.42;
      rows.forEach((tiles, r) => {
        const span = tiles.length * step;
        tiles.forEach((tile, i) => {
          const moved = r ? i * step - at : i * step + at;
          const x = (((moved % span) + span) % span) - step;
          const t = x / Math.max(W, 900);
          const y = Math.sin(t * Math.PI * 2.3 + r * 1.7) * step * 0.36;
          tile.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.cos(t * Math.PI * 2.3 + r * 1.7) * 9}deg)`;
        });
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) { last = performance.now(); lastY = window.scrollY; draw(last); }
    });
    watch.observe(el);
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  // Repeated so a row is always wider than the screen.
  const row = (tiles: Tile[]) => (
    <div className="wave-row" aria-hidden>
      {[...tiles, ...tiles, ...tiles].map((t, i) => <span key={i} style={{ background: t.tint }}><img src={t.src} alt="" data-emblem={t.tint ? "" : undefined} /></span>)}
    </div>
  );
  return (
    <section ref={ref} className="wave">
      {row(ROWS[0])}
      <div className="wave-copy">
        <Words>From mehendi to vidaai, every function has its moment</Words>
        <p>Each event gets its own art, its own timing and its own place on the invite.</p>
      </div>
      {row(ROWS[1])}
    </section>
  );
}

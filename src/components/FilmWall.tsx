import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { usePlayInView } from "@/hooks/use-play-in-view";
import { designs, remote, type Design } from "@/data/designs";

const baraat = designs.find((d) => d.invite === "royal-baraat")!;
const others = designs.filter((d) => d !== baraat);
// Five columns of three. The middle place belongs to the film.
const columns = [0, 1, 2, 3, 4].map((c) => [0, 1, 2].map((r) => (c === 2 && r === 1 ? null : others[(c * 3 + r + (c > 2 ? -1 : 0)) % others.length])));

/** A full-screen film that shrinks, as you scroll, into the middle card of a wall of invites. */
export default function FilmWall({ onOpen }: { onOpen: (design: Design) => void }) {
  const track = useRef<HTMLElement>(null);
  const film = usePlayInView();
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.35 });
  const p = still ? scrollYProgress : smooth;

  // --open goes 1 (full screen) to 0 (card); the sizes live in the stylesheet.
  const open = useTransform(p, [0.12, 0.72], [1, 0]);
  const words = useTransform(p, [0.12, 0.34], [1, 0]);
  const wall = useTransform(p, [0.3, 0.75], [1.5, 1]);
  const wallOn = useTransform(p, [0.25, 0.5], [0, 1]);
  const outer = useTransform(p, [0.3, 1], ["14vh", "-5vh"]);
  const inner = useTransform(p, [0.3, 1], ["-12vh", "4vh"]);
  const tag = useTransform(p, [0.74, 0.82], [0, 1]);

  return (
    <section ref={track} className="film">
      <div className="film-stage">
        <motion.div className="film-wall" style={{ scale: wall, opacity: wallOn }}>
          {columns.map((column, c) => (
            <motion.div key={c} style={{ y: c === 2 ? 0 : c % 2 ? inner : outer }}>
              {column.map((d, r) => d ? (
                <button key={r} type="button" onClick={() => onOpen(d)} aria-label={`Open the ${d.name} design`} tabIndex={c * 3 + r < others.length ? undefined : -1}><img src={d.still} alt="" loading="lazy" width={420} height={588} /></button>
              ) : <span key={r} />)}
            </motion.div>
          ))}
        </motion.div>
        <motion.button type="button" className="film-main" style={{ "--open": open } as never} onClick={() => onOpen(baraat)} aria-label="Open the Royal Baraat design">
          <video ref={film} muted loop playsInline preload="metadata" aria-hidden tabIndex={-1}>
            <source media="(max-aspect-ratio: 1/1)" src={remote("royal-baraat-intro-m.mp4")} type="video/mp4" />
            <source src={remote("royal-baraat-intro-d.mp4")} type="video/mp4" />
          </video>
          <motion.span className="tag" style={{ opacity: tag, scale: tag }}>Join the baraat</motion.span>
        </motion.button>
        <motion.h2 style={{ opacity: words }}>It opens like a film</motion.h2>
      </div>
    </section>
  );
}

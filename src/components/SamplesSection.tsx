import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { designs, MOODS, type Design, type Mood } from "@/data/designs";
import Words from "./Words";

/** Plays the opening film while pointed at or focused; on touch screens, while it is in the middle of the slider. */
function DesignCard({ design, onOpen }: { design: Design; onOpen: (design: Design) => void }) {
  const card = useRef<HTMLButtonElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => { if (live) film.current?.play().catch(() => {}); }, [live]);
  useEffect(() => {
    if (!window.matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches) return;
    const watch = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { rootMargin: "-20% -42% -20% -42%" });
    watch.observe(card.current!);
    return () => watch.disconnect();
  }, []);

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = card.current!.getBoundingClientRect();
    card.current!.style.setProperty("--tx", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    card.current!.style.setProperty("--ty", `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
  };
  const rest = () => { setLive(false); card.current!.style.removeProperty("--tx"); card.current!.style.removeProperty("--ty"); };

  return (
    <button ref={card} type="button" className="design" onClick={() => onOpen(design)} onMouseEnter={() => setLive(true)} onPointerMove={tilt} onMouseLeave={rest} onFocus={() => setLive(true)} onBlur={rest}>
      <span className="design-art">
        <img src={design.still} alt="" loading="lazy" width={420} height={588} draggable={false} />
        {live && design.film && <video ref={film} src={design.film} muted loop playsInline aria-hidden tabIndex={-1} onPlaying={(e) => { e.currentTarget.dataset.on = ""; }} />}
      </span>
      <strong>{design.name}</strong>
      <span className="design-line">{design.line}</span>
    </button>
  );
}

export default function SamplesSection({ onOpen }: { onOpen: (design: Design) => void }) {
  const [mood, setMood] = useState<Mood | null>(null);
  const rail = useRef<HTMLUListElement>(null);
  const { scrollXProgress } = useScroll({ container: rail });
  const go = (way: number) => rail.current!.scrollBy({ left: way * rail.current!.clientWidth * 0.75, behavior: "smooth" });
  const pick = (m: Mood | null) => { setMood(m); rail.current!.scrollTo({ left: 0 }); };

  return (
    <section id="samples" className="samples">
      <div className="wrap samples-head">
        <Words>Choose how your celebration opens</Words>
        <div className="samples-tools">
          <div className="chips" role="group" aria-label="Filter designs by style">
            {[null, ...MOODS].map((m) => <button key={m ?? "all"} type="button" aria-pressed={mood === m} onClick={() => pick(m)}>{m ?? "All"}</button>)}
          </div>
          <div className="samples-arrows">
            <button type="button" aria-label="Previous designs" onClick={() => go(-1)}><ArrowLeft size={20} /></button>
            <button type="button" aria-label="More designs" onClick={() => go(1)}><ArrowRight size={20} /></button>
          </div>
        </div>
      </div>
      <ul ref={rail} className="rail">
        <AnimatePresence mode="popLayout" initial={false}>
          {designs.filter((d) => !mood || d.mood === mood).map((design, i) => (
            <motion.li key={design.invite} layout initial={{ opacity: 0, scale: 0.85, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.85 }} transition={{ type: "spring", stiffness: 140, damping: 18, delay: i * 0.03 }}>
              <DesignCard design={design} onOpen={onOpen} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div className="wrap"><div className="rail-bar" aria-hidden><motion.span style={{ scaleX: scrollXProgress }} /></div></div>
    </section>
  );
}

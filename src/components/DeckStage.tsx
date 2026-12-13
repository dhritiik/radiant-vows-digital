import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { designs, type Design } from "@/data/designs";
import Words from "./Words";

const deck = ["wedding1", "haveli-gate", "rose-court", "wedding2", "lotus-lake", "mor-pankh", "royal-baraat"].map((id) => designs.find((d) => d.invite === id)!);
const N = deck.length;
const GUESTS: Record<number, string> = { 1: "For Nani ji", 3: "For Kabir", 5: "For the Mehtas" };

const STATEMENT = "Nani ji sees every function. Your office friends see the reception. Each guest opens an invite made only for them.".split(" ");

type Pose = { x: number; y: number; r: number; s: number };
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const blend = (a: Pose, b: Pose, t: number): Pose => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), r: mix(a.r, b.r, t), s: mix(a.s, b.s, t) });

/** Where each act of the stage starts and ends, as a share of its scroll length. */
const ACT = { stack: [0.05, 0.24], lift: [0.28, 0.48], open: [0.56, 0.84] } as const;

function Word({ progress, at, children }: { progress: MotionValue<number>; at: number; children: string }) {
  const opacity = useTransform(progress, [at, at + 0.05], [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** One pinned stage. The same seven cards fan out, stack, then shuffle upwards and open again as the line below lights up. */
export default function DeckStage({ onOpen }: { onOpen: (design: Design) => void }) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 130, damping: 28, mass: 0.35 });
  const progress = still ? scrollYProgress : smooth;
  const intro = useMotionValue(still ? 1 : 0);
  const mx = useSpring(0, { stiffness: 60, damping: 18 });
  const my = useSpring(0, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (still) return;
    const run = animate(intro, 1, { duration: 2.3, ease: "linear", delay: 0.15 });
    return () => run.stop();
  }, [intro, still]);

  useEffect(() => {
    const el = stage.current!;
    const cards = [...el.querySelectorAll<HTMLElement>(".deck-card")];
    let W = 0, H = 0, cw = 0, queued = 0;

    const measure = () => { W = el.clientWidth; H = el.clientHeight; cw = cards[0].offsetWidth; draw(); };

    const draw = () => {
      queued = 0;
      const p = progress.get(), wide = W > H * 1.05 && W > 760, k = intro.get();
      const rise = 1 - (1 - clamp(k / 0.5)) ** 3, fanned = 1 - (1 - clamp((k - 0.52) / 0.48)) ** 4;
      const bar = H < 560 ? 46 : 0; // on a sideways phone the menu bar covers the top of the stage
      cards.forEach((card, i) => {
        const mid = i - (N - 1) / 2;
        const act = ([a, b]: readonly [number, number]) => ease(clamp((clamp((p - a) / (b - a)) * 1.35 - (i / N) * 0.35)));
        const spread = Math.min(W * (wide ? 0.107 : 0.117), cw * 0.8);
        const pile: Pose = { x: (i - N + 1) * 2.5, y: H * 0.07 - (N - 1 - i) * 1.5, r: 0, s: 1 };
        const fan: Pose = { x: mid * spread, y: H * 0.07 + mid * mid * cw * 0.022, r: mid * 4.2, s: 1 };
        let pose = blend({ ...pile, r: -9 }, fan, fanned);
        pose = { ...pose, y: pose.y + (1 - rise) * H * 0.75, r: pose.r + (1 - rise) * 26 };
        pose = blend(pose, pile, act(ACT.stack));
        // Cards leave the pile left and right in turn, like a shuffle, and meet again above the line.
        const lift = act(ACT.lift), top = bar + H * (wide ? -0.2 : -0.19), s = wide ? 0.82 : 0.8;
        pose = blend(pose, { x: mid * cw * 0.07, y: top, r: mid * 4, s }, lift);
        pose.x += Math.sin(lift * Math.PI) * cw * (i % 2 ? 0.85 : -0.85);
        pose.r += Math.sin(lift * Math.PI) * (i % 2 ? 14 : -14);
        pose = blend(pose, { x: mid * spread * (wide ? 0.95 : 0.92), y: top + mid * mid * cw * 0.02, r: mid * 4.2, s }, act(ACT.open));
        const depth = (i + 2) * 1.5;
        card.style.transform = `translate3d(${pose.x + mx.get() * depth}px,${pose.y + my.get() * depth}px,0) rotate(${pose.r}deg) scale(${pose.s})`;
      });
      const on = (a: number, b: number) => (p > a && p < b ? "" : "hidden");
      el.dataset.act = p < ACT.stack[0] + 0.02 ? (k > 0.95 ? "fan" : "intro") : p < 0.31 ? "stack" : p < 0.74 ? "lift" : "open";
      for (const [name, a, b] of [["hero", -1, 0.22], ["statement", 0.36, 2]] as const)
        (el.querySelector(`[data-layer=${name}]`) as HTMLElement).style.visibility = on(a, b);
    };
    const queue = () => { queued ||= requestAnimationFrame(draw); };
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    const offs = [progress, intro, mx, my].map((v) => v.on("change", queue));
    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse" && !still) { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); } };
    el.addEventListener("pointermove", onMove);
    return () => { watch.disconnect(); offs.forEach((off) => off()); cancelAnimationFrame(queued); el.removeEventListener("pointermove", onMove); };
  }, [progress, intro, mx, my, still]);

  const heroOut = useTransform(progress, [0.03, 0.18], [1, 0]);
  const heroUp = useTransform(progress, [0.03, 0.2], ["0vh", "-26vh"]);
  const statementOn = useTransform(progress, [0.38, 0.46], [0, 1]);
  const statementY = useTransform(progress, [0.38, 0.48], [90, 0]);

  return (
    <section ref={track} className="deck">
      <div ref={stage} className="deck-stage" data-act="intro">
        <motion.div data-layer="hero" className="deck-hero" style={{ opacity: heroOut, y: heroUp }}>
          <Words as="h1">Wedding invites that know every guest by name</Words>
          <div className="deck-hero-foot">
            <p>Pick a design and send us your details. Each guest gets their own link, ready to open on WhatsApp.</p>
            <a href="#samples" className="btn">See the designs</a>
          </div>
        </motion.div>

        <motion.div data-layer="statement" className="deck-statement" style={{ opacity: statementOn, y: statementY }}>
          <p>{STATEMENT.map((w, i) => <Word key={i} progress={progress} at={0.47 + i * 0.019}>{w}</Word>)}</p>
        </motion.div>

        <div className="deck-cards">
          {deck.map((design, i) => (
            <button key={design.invite} type="button" className="deck-card" aria-label={`Open the ${design.name} design`} onClick={() => onOpen(design)}>
              <img src={design.still} alt="" width={420} height={588} draggable={false} />
              {GUESTS[i] && <span className="tag" style={{ "--n": i } as React.CSSProperties}>{GUESTS[i]}</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

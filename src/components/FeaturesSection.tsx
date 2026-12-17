import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Music2 } from "lucide-react";
import { usePlayInView } from "@/hooks/use-play-in-view";
import { designs, remote } from "@/data/designs";
import DressCode from "./DressCode";
import Words from "./Words";

const STORY = [
  { date: "June 2021", line: "A delayed train and a shared umbrella", art: "pushkar" },
  { date: "March 2022", line: "The first Holi together", art: "rajwada" },
  { date: "December 2023", line: "Asked at sunrise", art: "attalika" },
];

const PHONE = "(max-width: 40rem) and (prefers-reduced-motion: no-preference)";

function Tile({ title, text, className = "", at, children }: { title: string; text: string; className?: string; at: number; children: ReactNode }) {
  const [phone] = useState(() => window.matchMedia(PHONE).matches);
  return (
    <li className={className} style={{ "--i": at } as CSSProperties}>
      <motion.div className="tile" initial={phone ? false : { opacity: 0, y: 70, rotate: 1.5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ type: "spring", stiffness: 70, damping: 16 }}>
        <div className="tile-art">{children}</div>
        <h3>{title}</h3>
        <p>{text}</p>
      </motion.div>
    </li>
  );
}

/**
 * On phones the tiles are one pinned pile: scrolling brings each in from the right, onto the last one.
 * A sideways swipe moves the page's scroll position, so swiping and scrolling never disagree.
 */
function usePile() {
  const track = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const box = track.current!, ul = list.current!, last = ul.children.length - 1, phone = window.matchMedia(PHONE);
    const top = () => box.getBoundingClientRect().top + window.scrollY;
    const step = () => (box.offsetHeight - ul.parentElement!.offsetHeight) / last;
    const at = () => Math.max(0, Math.min(last, (window.scrollY - top()) / step()));
    const go = (i: number, behavior: ScrollBehavior) => window.scrollTo({ top: top() + Math.max(0, Math.min(last, i)) * step(), behavior });

    let queued = 0;
    const draw = () => {
      queued = 0;
      if (!phone.matches) return;
      // Each tile rests for a moment before the next one moves.
      const p = at(), whole = Math.floor(p), t = Math.max(0, Math.min(1, (p - whole - 0.15) / 0.7));
      ul.parentElement!.style.setProperty("--pos", String(whole + t * t * (3 - 2 * t)));
    };
    const queue = () => { queued ||= requestAnimationFrame(draw); };

    let drag: { x: number; y: number; from: number; on: boolean } | null = null;
    const down = (e: PointerEvent) => { if (phone.matches && e.pointerType !== "mouse" && e.isPrimary) drag = { x: e.clientX, y: e.clientY, from: at(), on: false }; };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      drag.on ||= Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - drag.y);
      if (drag.on) go(drag.from - dx / ul.clientWidth, "instant");
    };
    const up = (e: PointerEvent) => {
      if (drag?.on) {
        const dx = e.clientX - drag.x, from = Math.round(drag.from);
        go(Math.abs(dx) > 40 ? from - Math.sign(dx) : from, "smooth");
      }
      drag = null;
    };
    const cancel = () => { drag = null; };
    const focus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (phone.matches && el.matches(":focus-visible")) go([...ul.children].findIndex((li) => li.contains(el)), "instant");
    };

    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    ul.addEventListener("pointerdown", down);
    ul.addEventListener("pointermove", move);
    ul.addEventListener("pointerup", up);
    ul.addEventListener("pointercancel", cancel);
    ul.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue);
      ul.removeEventListener("pointerdown", down); ul.removeEventListener("pointermove", move);
      ul.removeEventListener("pointerup", up); ul.removeEventListener("pointercancel", cancel);
      ul.removeEventListener("focusin", focus);
    };
  }, []);
  return { track, list };
}

function Film() {
  const film = usePlayInView();
  return <><video ref={film} src={remote("haveli-gate-intro-m.mp4")} poster={designs.find((d) => d.id === "attalika")!.still} muted loop playsInline preload="none" aria-hidden tabIndex={-1} /><span className="tile-music"><Music2 size={17} />Your song plays here<i /><i /><i /></span></>;
}

function Rsvp() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  return (
    <div className="rsvp">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p key={answer ?? "ask"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.22 }} aria-live="polite">
          {answer === "yes" ? "See you at the sangeet, Nani ji!" : answer === "no" ? "We will miss you, Nani ji." : "Nani ji, will you be joining us?"}
        </motion.p>
      </AnimatePresence>
      <div>
        <button type="button" aria-pressed={answer === "yes"} onClick={() => setAnswer("yes")}>Joyfully accept</button>
        <button type="button" aria-pressed={answer === "no"} onClick={() => setAnswer("no")}>Regretfully decline</button>
      </div>
      {answer === "yes" && <span className="petals" aria-hidden>{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ "--x": `${Math.cos(i * 2.4) * (70 + (i % 5) * 34)}px`, "--y": `${Math.sin(i * 2.4) * (60 + (i % 4) * 30) - 40}px`, "--r": `${i * 67}deg`, "--c": ["#e3b765", "#c2185b", "#f28c28", "#f6a5b5"][i % 4] } as CSSProperties} />)}</span>}
    </div>
  );
}

/** Counts to the next 14 February, like the sample invites. */
function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const year = new Date(now).getFullYear();
  const day = (y: number) => new Date(y, 1, 14, 18, 30).getTime();
  const left = Math.floor(((day(year) > now ? day(year) : day(year + 1)) - now) / 1000);
  const parts = [["days", Math.floor(left / 86400)], ["hours", Math.floor(left / 3600) % 24], ["minutes", Math.floor(left / 60) % 60], ["seconds", left % 60]] as const;
  return (
    <div className="count" style={{ backgroundImage: `url(${remote("royal-baraat-night-d.webp")})` }}>
      {parts.map(([unit, n]) => (
        <span key={unit}>
          <b><AnimatePresence mode="popLayout" initial={false}><motion.i key={n} initial={{ y: "60%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-60%", opacity: 0 }} transition={{ duration: 0.3 }}>{n}</motion.i></AnimatePresence></b>
          {unit}
        </span>
      ))}
    </div>
  );
}

function Story() {
  const [top, setTop] = useState(0);
  return (
    <button type="button" className="story" onClick={() => setTop((top + 1) % STORY.length)} aria-label="Show the next story card">
      {STORY.map((card, i) => {
        const place = (i - top + STORY.length) % STORY.length;
        return (
          <motion.span key={card.date} animate={{ x: place * 26, y: place * -10, rotate: place * 7 - 5, scale: 1 - place * 0.06 }} style={{ zIndex: 3 - place }} transition={{ type: "spring", stiffness: 170, damping: 17 }}>
            <img src={designs.find((d) => d.id === card.art)!.still} alt="" loading="lazy" draggable={false} />
            <span><b>{card.date}</b>{card.line}</span>
          </motion.span>
        );
      })}
    </button>
  );
}

export default function FeaturesSection() {
  const { track, list } = usePile();
  return (
    <section ref={track} id="features" className="wrap band features">
      <div className="features-stage">
      <header className="head"><Words>Everything a guest needs, in one link</Words></header>
      <ul ref={list} className="tiles">
        <Tile at={0} className="tile-film" title="Their name, your music" text="One tap and the doors open, with your song playing and their name on the first page."><Film /></Tile>
        <Tile at={1} title="RSVP in one tap" text="Go on, answer for Nani ji. You see who is coming and how many seats each event needs."><Rsvp /></Tile>
        <Tile at={2} className="tile-dress" title="A dress code they can see" text="Show the actual colours for each function, so nobody has to call and ask."><DressCode /></Tile>
        <Tile at={3} className="tile-wide" title="A countdown to the day" text="The same link keeps counting, so guests can come back any time."><Countdown /></Tile>
        <Tile at={4} title="Your story, in your photos" text="Guests flip through it, from the first hello to the proposal. Tap the cards."><Story /></Tile>
        <Tile at={5} className="tile-last" title="Directions that just open" text="Every venue opens in Maps, so nobody ends up at the wrong lawn.">
          <div className="route"><svg viewBox="0 0 320 200" preserveAspectRatio="none" fill="none" aria-hidden><path className="route-road" vectorEffect="non-scaling-stroke" d="M-10 170C60 170 60 110 120 112S190 172 240 140S250 60 292 52" /><path className="route-line" vectorEffect="non-scaling-stroke" d="M-10 170C60 170 60 110 120 112S190 172 240 140S250 60 292 52" /></svg><img src={remote("royal-baraat-car.webp")} alt="" loading="lazy" /><span><MapPin size={22} />The venue</span></div>
        </Tile>
      </ul>
      <ol className="seek" aria-hidden>{Array.from({ length: 6 }, (_, i) => <li key={i} style={{ "--i": i } as CSSProperties} />)}</ol>
      </div>
    </section>
  );
}

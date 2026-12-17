import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { remote } from "@/data/designs";

const couples = import.meta.glob<string>("../assets/dress/*.webp", { eager: true, query: "?url", import: "default" });

/** `wall` is the room behind, dark to light. `shades` are the colours worn. */
const LOOKS: { event: string; theme: string; look: string; emblem: string; wall: string[]; garland: string[]; shades: string[]; trim: string }[] = [
  { event: "Mehendi", theme: "Greens and florals", look: "mehendi", emblem: "mehendi", wall: ["#1f4a33", "#6f9a5c"], garland: ["#f2a922", "#fff3d1"], shades: ["#1f7a50", "#ea4f86", "#aeb2c0", "#8ecaa4"], trim: "#f6d27a" },
  { event: "Haldi", theme: "Sunshine yellows", look: "haldi", emblem: "haldi", wall: ["#d9821b", "#fbd25e"], garland: ["#f26a1b", "#fff8e2"], shades: ["#fbe08a", "#1d3f78", "#f7a81f", "#fff8ea"], trim: "#c4561a" },
  { event: "Sangeet", theme: "All the colours", look: "sangeet", emblem: "dhol", wall: ["#24104a", "#7a3fa8"], garland: ["#e3b765", "#e0508d"], shades: ["#d42a4e", "#f2b233", "#1f55a0", "#14808a"], trim: "#ffd98a" },
  { event: "Reception", theme: "Ivory and emerald", look: "reception", emblem: "lamp", wall: ["#120d14", "#5d1a30"], garland: ["#d9ad55", "#fff0cf"], shades: ["#efe0bd", "#d42d80", "#8b2145", "#0f4a42"], trim: "#e8c06d" },
];

/** A couple dressed for the chosen function. */
export default function DressCode() {
  const [look, setLook] = useState(0);
  const [tapped, setTapped] = useState(false);
  const still = useReducedMotion();
  const { theme, emblem, wall, garland, shades, trim, look: name } = LOOKS[look];
  return (
    <div className="dress" style={{ backgroundColor: wall[0] }}>
      <svg key={look} className="dress-scene" viewBox="62 0 196 214" aria-hidden>
        <defs>
          <radialGradient id="dress-glow" cy=".3" r=".4"><stop stopColor={wall[1]} /><stop offset="1" stopColor={wall[1]} stopOpacity="0" /></radialGradient>
        </defs>
        <rect x="-160" y="-110" width="640" height="600" fill="url(#dress-glow)" />
        {/* a scalloped arch behind the couple */}
        <path d="M34 330V112q0-20 18-24q2-22 26-24q8-20 34-18q20-22 48-34q28 12 48 34q26-2 34 18q24 2 26 24q18 4 18 24V330" fill="#fff6e0" fillOpacity=".2" stroke={trim} strokeWidth="1.5" strokeOpacity=".75" />
        <ellipse cx="160" cy="211" rx="128" ry="7" fill="#000" fillOpacity=".22" />
        {/* garland across the top */}
        {garland.map((c, i) => <path key={c} d="M-160 14Q-120 46 -80 14T0 14Q40 46 80 14Q120 46 160 14Q200 46 240 14Q280 46 320 14Q360 46 400 14T480 14" transform={`translate(0 ${-6 - i * 0.5})`} fill="none" stroke={c} strokeWidth={i ? 4.5 : 8.5} strokeDasharray="0 9" strokeDashoffset={i * 4.5} strokeLinecap="round" />)}
        <motion.image href={couples[`../assets/dress/${name}.webp`]} x="90" y="4" width="140" height="207" initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} />
      </svg>
      {/* loads the other couples once the card is near, so a tap changes them at once */}
      {Object.values(couples).map((src) => <img key={src} className="dress-ahead" src={src} alt="" loading="lazy" />)}
      <img key={emblem} className="dress-emblem" src={remote(`invite-emblem-${emblem}.webp`)} alt="" loading="lazy" />
      <p aria-live="polite">{theme}<span aria-hidden>{shades.map((c) => <i key={c} style={{ background: c }} />)}</span></p>
      {!tapped && <span className="dress-hint" aria-hidden>Tap to see more <ArrowDown size={16} /></span>}
      <div className="dress-pick" role="group" aria-label="Choose a function">{LOOKS.map((l, i) => <button key={l.event} type="button" aria-pressed={i === look} onClick={() => { setLook(i); setTapped(true); }}>{l.event}</button>)}</div>
    </div>
  );
}

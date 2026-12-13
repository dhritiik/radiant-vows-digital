import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import Words from "./Words";

const STEPS = [
  { title: "Pick a design", text: "Message us the one you like. We will help if you are torn between two." },
  { title: "Send your details", text: "Names, events, photos, a song, and your guest list in a simple spreadsheet." },
  { title: "Share the links", text: "We build it and make a link for every guest, ready to send on WhatsApp." },
];

/** Three cards pegged to the gold thread from the logo, swinging as they arrive. */
export default function StepsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.35"] });

  return (
    <section id="how-it-works" className="steps">
      <header className="head wrap"><Words>You plan the wedding. We make the invite.</Words></header>
      <div ref={ref} className="steps-line">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none" aria-hidden><motion.path d="M-20 22C260 92 420 78 560 52S700 -8 742 34S690 104 660 66S800 24 960 62S1260 92 1460 18" vectorEffect="non-scaling-stroke" style={{ pathLength: still ? 1 : scrollYProgress }} /></svg>
        <ol className="wrap">
          {STEPS.map((step, i) => (
            <motion.li key={step.title} initial={still ? false : { opacity: 0, y: -40, rotate: i % 2 ? 22 : -22 }} whileInView={{ opacity: 1, y: 0, rotate: [-3, 2.5, -2][i] }} whileHover={{ rotate: 0, y: 6 }} viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ type: "spring", stiffness: 60, damping: 5.5, delay: i * 0.16 }}>
              <span>{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

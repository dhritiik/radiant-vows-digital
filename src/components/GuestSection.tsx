import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { remote } from "@/data/designs";
import Words from "./Words";

const EVENTS = [
  { name: "Mehendi", when: "Friday, 4:00 PM" },
  { name: "Sangeet", when: "Saturday, 7:30 PM" },
  { name: "Wedding", when: "Sunday, 6:30 PM" },
  { name: "Reception", when: "Monday, 7:30 PM" },
];
const EXAMPLES = [
  { label: "Close family", name: "Radhika & Family", seats: [4, 4, 4, 4] },
  { label: "College friend", name: "Kabir Mehta", seats: [0, 2, 2, 0] },
  { label: "Colleague", name: "Ms. Ananya Rao", seats: [0, 0, 0, 1] },
];
const toSlug = (name: string) => name.toLowerCase().replace(/&/g, "and").replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "guest";

/** Visitors address a sample invite themselves: name, events and seats change it as they type. */
export default function GuestSection() {
  const [name, setName] = useState(EXAMPLES[0].name);
  const [seats, setSeats] = useState(EXAMPLES[0].seats);
  const guest = name.trim() || "Your guest";
  const setSeat = (i: number, n: number) => setSeats((all) => all.map((s, j) => (j === i ? Math.max(0, Math.min(9, n)) : s)));

  return (
    <section id="personal" className="guest">
      <div className="wrap guest-grid">
        <div className="guest-form">
          <Words as="h2">Try it. Write a guest's name.</Words>
          <p>Type a name and choose their events. The invite on the phone is what that guest would see.</p>

          <div className="chips" role="group" aria-label="Example guests">
            {EXAMPLES.map((e) => (
              <button key={e.label} type="button" aria-pressed={name === e.name && seats.join() === e.seats.join()} onClick={() => { setName(e.name); setSeats(e.seats); }}>{e.label}</button>
            ))}
          </div>

          <label className="guest-name">
            Guest name
            <input value={name} maxLength={34} autoComplete="off" onChange={(e) => setName(e.target.value)} />
          </label>

          <ul className="guest-events">
            {EVENTS.map((event, i) => (
              <li key={event.name} data-off={!seats[i] || undefined}>
                <label>
                  <input type="checkbox" checked={seats[i] > 0} onChange={(e) => setSeat(i, e.target.checked ? 2 : 0)} />
                  {event.name}
                </label>
                {seats[i] > 0 && (
                  <span className="seats">
                    <button type="button" aria-label={`Fewer seats for ${event.name}`} disabled={seats[i] === 1} onClick={() => setSeat(i, seats[i] - 1)}><Minus size={15} /></button>
                    <output>{seats[i]} {seats[i] === 1 ? "seat" : "seats"}</output>
                    <button type="button" aria-label={`More seats for ${event.name}`} disabled={seats[i] === 9} onClick={() => setSeat(i, seats[i] + 1)}><Plus size={15} /></button>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="guest-view">
          <div className="phone phone-big">
            <div className="mini" style={{ backgroundImage: `url(${remote("haveli-gate-hero-m.webp")})` }}>
              <p className="mini-couple"><small>Together with their families</small>Anaya<br />&amp; Veer</p>
              <div className="mini-sheet">
                <p>An invitation for</p>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p key={guest} className="mini-name" initial={{ opacity: 0.2 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>{guest}</motion.p>
                </AnimatePresence>
                <ul>
                  <AnimatePresence initial={false}>
                    {EVENTS.map((event, i) => seats[i] > 0 && (
                      <motion.li key={event.name} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                        <div><b>{event.name}</b><span>{event.when}</span><i>{seats[i]} {seats[i] === 1 ? "seat" : "seats"} reserved</i></div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                {!seats.some(Boolean) && <p className="mini-empty">Choose at least one event for this guest.</p>}
              </div>
            </div>
          </div>
          <div className="chat" aria-hidden>
            <p>Dear {guest}, we would love to have you with us.</p>
            <p className="chat-link">yourstrulyinvites.com/i/anaya-veer/…/{toSlug(guest)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";

/** Plays a muted film only while it is on screen. Leaves it on its first frame when motion is reduced. */
export function usePlayInView() {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = film.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.15 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return film;
}

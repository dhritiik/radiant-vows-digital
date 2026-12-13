import { EMAIL, INSTAGRAM_URL } from "@/data/designs";
import { navLinks } from "@/data/nav";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <a href="#top" className="footer-brand"><img src="/logo.webp" alt="" loading="lazy" width={640} height={352} /><span>Yours Truly</span></a>
        <nav aria-label="Footer">
          {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </nav>
        <p>© {new Date().getFullYear()} Yours Truly. Made in India.</p>
      </div>
    </footer>
  );
}

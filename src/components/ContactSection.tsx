import { motion } from "framer-motion";
import { Instagram, Mail } from "lucide-react";
import { EMAIL, INSTAGRAM_URL, remote } from "@/data/designs";
import Words from "./Words";

const rise = { initial: { opacity: 0, y: 80 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -12% 0px" } };

export default function ContactSection() {
  // Set by PricingSection when a package is chosen.
  const pkg = sessionStorage.getItem("selectedPackage");
  const subject = encodeURIComponent(`Digital Invite Enquiry${pkg ? ` - ${pkg} Package` : ""}`);

  return (
    <section id="contact" className="wrap closing">
      <motion.div {...rise} transition={{ type: "spring", stiffness: 70, damping: 16 }} className="closing-main">
        <picture><source media="(max-width: 48rem)" srcSet={remote("royal-baraat-night-m.webp")} /><img src={remote("royal-baraat-night-d.webp")} alt="" loading="lazy" /></picture>
        <div>
          <Words>Tell us your date. We'll start on your invite.</Words>
          <a className="btn btn-gold" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Instagram size={19} />Message us on Instagram</a>
        </div>
      </motion.div>
      <motion.div {...rise} transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.12 }} className="closing-own">
        <img src="/logo.webp" alt="" loading="lazy" width={640} height={352} />
        <div>
          <h3>Want something of your own?</h3>
          <p>Send us your theme photos and we will shape an invite around them.</p>
          <a className="btn" href={`mailto:${EMAIL}?subject=${subject}`}><Mail size={19} />Send an email</a>
        </div>
      </motion.div>
    </section>
  );
}

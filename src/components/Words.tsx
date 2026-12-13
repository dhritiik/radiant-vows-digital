import { motion, useReducedMotion } from "framer-motion";

/** A heading whose words come into focus one after another, once. */
export default function Words({ children, as: Tag = "h2", delay = 0, className }: { children: string; as?: "h1" | "h2" | "h3"; delay?: number; className?: string }) {
  const still = useReducedMotion();
  if (still) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag className={className} aria-label={children}>
      <motion.span aria-hidden initial="off" whileInView="on" viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ staggerChildren: 0.075, delayChildren: delay }}>
        {children.split(" ").map((word, i) => (
          <span key={i}>
            <motion.span className="word" variants={{ off: { opacity: 0, y: "0.35em", filter: "blur(10px)" }, on: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.22, 0.8, 0.24, 1] } } }}>{word}</motion.span>{" "}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

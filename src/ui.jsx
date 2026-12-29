import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const Section = ({ id, title, children }) => (
  <motion.section id={id} aria-labelledby={`${id}-title`} className="py-16"
    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}>
    <h2 id={`${id}-title`} className="mb-8 text-3xl font-bold">{title}</h2>
    {children}
  </motion.section>
);

export const LinkButton = ({ href, children, className = "" }) =>
  href ? <a className={`btn ${className}`} href={href} target="_blank" rel="noreferrer">{children}</a>
       : <span className={`btn opacity-50 ${className}`}>{children} (coming soon)</span>;

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 35 }), sy = useSpring(y, { stiffness: 500, damping: 35 });
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e) => { x.set(e.clientX - 14); y.set(e.clientY - 14); };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);
  return <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-50 hidden h-7 w-7 rounded-full border border-(--accent) lg:block" />;
}

import { motion, animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";




export default function PageTransition({ children }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    let animation;

    const timer = setTimeout(() => {
      const position =
        sectionRef.current.getBoundingClientRect().top + window.scrollY;

      animation = animate(window.scrollY, Math.max(0, position - 100), {
        duration: 1.8,
        ease: [0.45, 0, 0.25, 1],
        onUpdate: (value) => window.scrollTo(0, value),
      });
    }, 150);

    return () => {
      clearTimeout(timer);
      animation?.stop();
    };
  }, [reducedMotion]);

  return (
    <motion.div
      ref={sectionRef}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: reducedMotion ? 0 : 1.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );}
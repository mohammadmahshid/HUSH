"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

export function CursorMotion() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.3 });
  const ringX = useSpring(x, { stiffness: 170, damping: 24, mass: 0.65 });
  const ringY = useSpring(y, { stiffness: 170, damping: 24, mass: 0.65 });

  useEffect(() => {
    if (reduceMotion) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      document.body.classList.add("cursor-active");
    };
    const targetChange = (event: PointerEvent) => {
      const target = event.target;
      setInteractive(target instanceof Element && Boolean(target.closest("a, button, input, textarea, select, [role='button']")));
    };
    const leave = () => {
      setVisible(false);
      setInteractive(false);
      document.body.classList.remove("cursor-active");
    };
    const leaveDocument = (event: PointerEvent) => {
      if (event.relatedTarget === null) leave();
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerout", leaveDocument);
    document.addEventListener("pointerover", targetChange);
    document.addEventListener("pointerout", targetChange);
    window.addEventListener("blur", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leaveDocument);
      document.removeEventListener("pointerover", targetChange);
      document.removeEventListener("pointerout", targetChange);
      window.removeEventListener("blur", leave);
      document.body.classList.remove("cursor-active");
    };
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <div className={`cursor-motion${visible ? " is-visible" : ""}`} aria-hidden="true">
      <motion.span className="cursor-dot" style={{ x: springX, y: springY }} />
      <motion.span
        className={`cursor-ring${interactive ? " is-interactive" : ""}`}
        style={{ x: ringX, y: ringY }}
        animate={{ scale: interactive ? 1.55 : 1, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <span>{interactive ? "GO" : ""}</span>
      </motion.span>
    </div>
  );
}

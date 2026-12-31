"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useRef } from "react";

export function HushVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const tiltX = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });
  const depthX = useSpring(useMotionValue(0), { stiffness: 75, damping: 19 });
  const depthY = useSpring(useMotionValue(0), { stiffness: 75, damping: 19 });
  const figureX = useSpring(useMotionValue(0), { stiffness: 145, damping: 22 });
  const figureY = useSpring(useMotionValue(0), { stiffness: 145, damping: 22 });
  const lightX = useSpring(useMotionValue(0), { stiffness: 55, damping: 18 });
  const lightY = useSpring(useMotionValue(0), { stiffness: 55, damping: 18 });

  useEffect(() => {
    const visual = visualRef.current;
    const hero = visual?.closest<HTMLElement>(".hero");
    if (!visual || !hero) return;

    let frame = 0;
    const updateScrollMotion = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const heroTop = hero.getBoundingClientRect().top + window.scrollY;
        const progress = Math.min(
          1,
          Math.max(0, (window.scrollY - heroTop) / Math.max(hero.offsetHeight, 1)),
        );
        visual.style.setProperty("--shadow-descent", `${reduceMotion ? 0 : progress * 190}px`);
        visual.style.setProperty("--shadow-scale", `${reduceMotion ? 1 : 1 + progress * 4}`);
      });
    };

    updateScrollMotion();
    window.addEventListener("scroll", updateScrollMotion, { passive: true });
    window.addEventListener("resize", updateScrollMotion);

    return () => {
      window.removeEventListener("scroll", updateScrollMotion);
      window.removeEventListener("resize", updateScrollMotion);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tiltX.set(y * -6);
    tiltY.set(x * 8);
    depthX.set(x * -20);
    depthY.set(y * -15);
    figureX.set(x * 16);
    figureY.set(y * 12);
    lightX.set(x * 230);
    lightY.set(y * 160);
  }

  function resetScene() {
    tiltX.set(0);
    tiltY.set(0);
    depthX.set(0);
    depthY.set(0);
    figureX.set(0);
    figureY.set(0);
    lightX.set(0);
    lightY.set(0);
  }

  return (
    <div
      ref={visualRef}
      className="hush-visual"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetScene}
    >
      <motion.div
        className="stairwell-light"
        style={{ x: lightX, y: lightY }}
      />
      <motion.div
        className="visual-stage"
        style={{ rotateX: tiltX, rotateY: tiltY }}
      >
        <motion.div
          className="stairwell-depth"
          style={{ x: depthX, y: depthY }}
        >
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="stairwell-glow" cx="54%" cy="48%" r="53%">
                <stop offset="0" stopColor="#d2d2ce" stopOpacity=".84" />
                <stop offset=".34" stopColor="#85868b" stopOpacity=".38" />
                <stop offset="1" stopColor="#101116" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="stairwell-opening" x1="0" y1="0" x2="0.8" y2="1">
                <stop offset="0" stopColor="#777a80" />
                <stop offset=".48" stopColor="#292c33" />
                <stop offset="1" stopColor="#101116" />
              </linearGradient>
              <linearGradient id="stairwell-left" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#08090d" />
                <stop offset=".65" stopColor="#303138" />
                <stop offset="1" stopColor="#17181e" />
              </linearGradient>
              <linearGradient id="stairwell-right" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0" stopColor="#08090d" />
                <stop offset=".65" stopColor="#303138" />
                <stop offset="1" stopColor="#17181e" />
              </linearGradient>
              <linearGradient id="stair-tread" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#303139" />
                <stop offset="1" stopColor="#090a0f" />
              </linearGradient>
              <radialGradient id="stairwell-vignette">
                <stop offset=".38" stopColor="#000" stopOpacity="0" />
                <stop offset="1" stopColor="#000" stopOpacity=".76" />
              </radialGradient>
              <filter id="stairwell-cloud" x="-30%" y="-30%" width="160%" height="160%">
                <feTurbulence type="fractalNoise" baseFrequency=".009 .024" numOctaves="3" seed="12" />
                <feColorMatrix values="1 0 0 0 .45 0 1 0 0 .45 0 0 1 0 .48 0 0 0 .19 0" />
              </filter>
            </defs>
            <rect width="1440" height="900" fill="url(#stairwell-glow)" />
            <path d="M0 130 502 178 650 622 0 900Z" fill="url(#stairwell-left)" />
            <path d="m1440 130-502 48-148 444 650 278Z" fill="url(#stairwell-right)" />
            <path d="M505 618V318c0-83 83-140 215-140s215 57 215 140v300Z" fill="url(#stairwell-opening)" />
            <path d="M505 618V318c0-83 83-140 215-140s215 57 215 140v300Z" filter="url(#stairwell-cloud)" opacity=".72" />
            <path d="M535 585V298c0-83 83-150 185-150s185 67 185 150v287Z" fill="url(#stairwell-glow)" opacity=".72" />
            <path d="m0 900 650-278h140l650 278Z" fill="#121318" />
            <g stroke="#707178" strokeOpacity=".42" strokeWidth="2">
              <path d="m650 622 140 0 22 28H628Z" fill="url(#stair-tread)" />
              <path d="m628 650 184 0 29 31H599Z" fill="url(#stair-tread)" />
              <path d="m599 681 242 0 38 36H561Z" fill="url(#stair-tread)" />
              <path d="m561 717 318 0 48 42H513Z" fill="url(#stair-tread)" />
              <path d="m513 759 414 0 61 48H452Z" fill="url(#stair-tread)" />
              <path d="m452 807 536 0 93 93H359Z" fill="url(#stair-tread)" />
            </g>
            <path d="m650 615-439 285M790 615l439 285" fill="none" stroke="#c4c5c6" strokeOpacity=".76" strokeWidth="5" />
            <path d="m650 615-439 285M790 615l439 285" fill="none" stroke="#f1f1ed" strokeOpacity=".38" strokeWidth="1" />
            <rect width="1440" height="900" fill="url(#stairwell-vignette)" />
          </svg>
        </motion.div>
        <div
          className="stairwell-figure"
        >
          <motion.div
            className="stairwell-figure-shift"
            style={{ x: figureX, y: figureY }}
          >
            <svg viewBox="0 0 1440 900">
              <g>
                <ellipse cx="720" cy="610" rx="33" ry="7" fill="#050609" opacity=".8" />
                <circle cx="720" cy="526" r="13" fill="#111217" />
                <path d="M709 545q11-12 22 0l8 47h-38Z" fill="#111217" />
                <path d="m710 583-10 34h11l14-31 13 31h11l-9-35Z" fill="#111217" />
                <path d="m710 551-22 26 6 6 24-19M730 551l20 15-3 7-22-12" fill="none" stroke="#111217" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

export function ClosingPondRipple() {
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ripple = rippleRef.current;
    const section = ripple?.parentElement;
    if (!ripple || !section) return;
    const rippleElement: HTMLDivElement = ripple;
    const sectionElement: HTMLElement = section;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function updateRipple(event: PointerEvent) {
      const bounds = sectionElement.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;

      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        rippleElement.style.setProperty("--pond-x", `${pointerX}px`);
        rippleElement.style.setProperty("--pond-y", `${pointerY}px`);
        rippleElement.classList.add("is-active");
        frame = 0;
      });
    }

    function hideRipple() {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      rippleElement.classList.remove("is-active");
    }

    sectionElement.addEventListener("pointermove", updateRipple, { passive: true });
    sectionElement.addEventListener("pointerdown", updateRipple, { passive: true });
    sectionElement.addEventListener("pointerleave", hideRipple);

    return () => {
      sectionElement.removeEventListener("pointermove", updateRipple);
      sectionElement.removeEventListener("pointerdown", updateRipple);
      sectionElement.removeEventListener("pointerleave", hideRipple);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={rippleRef} className="closing-pond-ripple" aria-hidden="true" />;
}

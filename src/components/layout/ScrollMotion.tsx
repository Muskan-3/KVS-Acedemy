"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Plays each ".reveal" (fade and slide up) and "[data-draw]" (line drawing)
 * once, when it scrolls into view. Only this script hides anything, and only
 * what is still below the screen, so the page is complete without JavaScript.
 */
export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (waiting.has(target)) {
            if (!isIntersecting) continue;
            waiting.delete(target);
            observer.unobserve(target);
            play(target, Math.min(order++, 3) * 70);
          } else if (boundingClientRect.top >= window.innerHeight) {
            waiting.add(target);
            target.setAttribute("data-waiting", "");
          } else {
            observer.unobserve(target); // Already on screen, or passed: leave it alone.
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    document.querySelectorAll(".reveal, [data-draw]").forEach((element) => {
      if (!element.parentElement?.closest(".reveal")) observer.observe(element);
    });
    return () => {
      observer.disconnect();
      waiting.forEach((element) => element.removeAttribute("data-waiting"));
    };
  }, [pathname]);

  return null;
}

function play(element: Element, delay: number) {
  const line = element.querySelector("[data-draw-line]");
  if (line) {
    line.animate(
      [
        { strokeDasharray: "1 1", strokeDashoffset: 1 },
        { strokeDasharray: "1 1", strokeDashoffset: 0 },
      ],
      { duration: 2200, delay: 250, easing: "cubic-bezier(0.45, 0, 0.3, 1)", fill: "backwards" },
    );
  } else {
    element.animate(
      [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 500, delay, easing: EASE, fill: "backwards" },
    );
  }
  element.removeAttribute("data-waiting");
}

"use client";

import { scroll } from "motion";
import { useLayoutEffect } from "react";

export default function PortraitMotion() {
  useLayoutEffect(() => {
    const start = document.querySelector<HTMLElement>(".portrait-start")!;
    const photo = start.querySelector("a")!;
    const end = document.querySelector<HTMLElement>(".portrait-end")!;
    const opening = document.querySelector<HTMLElement>(".opening")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    // Both slots stay in normal flow. Only the card between them moves.
    let dx = 0, dy = 0, scale = 1, distance = 1;
    function move(y: number) {
      if (reduced.matches) return;
      const t = Math.max(0, Math.min(1, y / distance));
      const ease = t * t * (3 - 2 * t);
      const angle = -180 * ease;
      photo.style.transform = `translate3d(${dx * t}px, ${dy * t}px, 0) perspective(850px) rotateY(${angle}deg) scale(${1 + (scale - 1) * t})`;
      photo.style.borderRadius = 9 + t * 5 + "px";
      photo.style.pointerEvents = t > .85 ? "none" : "";
    }

    function measure() {
      if (reduced.matches) {
        opening.removeAttribute("data-flip");
        photo.removeAttribute("style");
        return;
      }
      const a = start.getBoundingClientRect();
      const b = end.getBoundingClientRect();
      dx = b.left - a.left + (b.width - a.width) / 2;
      dy = b.top - a.top + (b.height - a.height) / 2;
      scale = b.width / a.width;
      distance = Math.max(1, b.bottom + window.scrollY - innerHeight + 24);
      opening.dataset.flip = "true";
      move(window.scrollY);
    }
    measure();
    const observer = new ResizeObserver(measure);
    [start, end, opening].forEach(el => observer.observe(el));
    const stop = scroll((_, info) => move(info.y.current));
    reduced.addEventListener("change", measure);
    return () => {
      stop();
      observer.disconnect();
      reduced.removeEventListener("change", measure);
      photo.removeAttribute("style");
      opening.removeAttribute("data-flip");
    };
  }, []);
  return null;
}

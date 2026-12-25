"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Crowd() {
  const scene = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(reduced.matches);
    update();
    reduced.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(scene.current!);
    return () => { observer.disconnect(); reduced.removeEventListener("change", update); };
  }, []);

  return (
    <>
      <div ref={scene} className="crowd" data-playing={visible && !paused}>
        <span aria-hidden="true">ASMIT<br />KAUSHAL</span>
        <div className="crowd-row rear" aria-hidden="true" />
        <a href="/world" aria-label="Explore the World of Asmit">
          <Image src="/asmit-illustration.webp" alt="An illustration of Asmit in a crowd" width={300} height={900} unoptimized />
        </a>
        <div className="crowd-row front" aria-hidden="true" />
      </div>
      <div className="shell endnote">
        <a href="/world">Glad you’re part of the crowd. Explore my world ↗</a>
        <button aria-label={paused ? "Play crowd animation" : "Pause crowd animation"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
    </>
  );
}

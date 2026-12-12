"use client";

import { Bot, Boxes, Braces, CodeXml, Database, GitFork, Pause, Play, Terminal, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const lanes = [
  [Bot, CodeXml, Workflow, Boxes, Terminal, Braces, Database, GitFork],
  [Workflow, Terminal, GitFork, Database, CodeXml, Bot, Boxes, Braces],
];

export default function FooterMotion() {
  const scene = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = scene.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={scene} className="footer-scene" data-moving={inView && !paused}>
      <div className="footer-art" id="footer-art" aria-hidden="true">
        <span className="footer-wordmark">ASMIT.</span>
        <div className="footer-lanes">
          {lanes.map((icons, lane) => (
            <div className="footer-lane" key={lane}>
              <div className="footer-lane-track">
                {[0, 1].map((repeat) => (
                  <div className="footer-icon-set" key={repeat}>
                    {icons.map((Icon, index) => <div className="footer-tile" key={index}><Icon strokeWidth={1.35} /></div>)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="footer-motion-control"
        aria-controls="footer-art"
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        {paused ? "Play animation" : "Pause animation"}
      </button>
    </div>
  );
}

"use client";

import { Ellipsis, GitFork, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const primary = [["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]];
const secondary = [["Skills", "#skills"], ["Experience", "#experience"], ["Automation", "#automation"]];

export default function SiteNav({ github, linkedin }: { github: string; linkedin: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("portfolio-theme") === "dark") {
        document.documentElement.dataset.theme = "dark";
        setDark(true);
      }
    } catch { /* The theme still works when storage is disabled. */ }
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
    try { localStorage.setItem("portfolio-theme", next ? "dark" : "light"); } catch { /* Optional preference. */ }
  }

  function closeMenu() {
    dialog.current?.close();
    setExpanded(false);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Asmit Kaushal, back to top">Asmit</a>
        <div className="nav-actions">
          <button type="button" className="theme-toggle" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>
            {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Navigation menu"
            aria-haspopup="dialog"
            aria-controls="site-menu"
            aria-expanded={expanded}
            onClick={() => {
              dialog.current?.showModal();
              setExpanded(true);
            }}
          >
            <Ellipsis size={22} strokeWidth={3} aria-hidden="true" />
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        id="site-menu"
        className="site-menu"
        aria-label="Navigation menu"
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeMenu();
        }}
      >
        <div className="menu-layout">
          <button type="button" className="menu-close" onClick={closeMenu} autoFocus>
            <span>close</span><span className="menu-circle"><X size={20} aria-hidden="true" /></span>
          </button>
          <nav aria-label="Main navigation">
            <div className="menu-primary">{primary.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}</div>
            <div className="menu-secondary">{secondary.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}</div>
          </nav>
          <div className="menu-bottom">
            <span>Asmit Kaushal · Lucknow, India</span>
            <div>
              <a className="menu-circle" aria-label="GitHub" href={github}><GitFork size={19} aria-hidden="true" /></a>
              <a className="menu-circle" aria-label="LinkedIn" href={linkedin}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="1.5" y="1.5" width="17" height="17" rx="2" stroke="currentColor" />
                  <circle cx="6" cy="6" r="1.15" fill="currentColor" />
                  <path d="M6 9v5.5m4-5.5v5.5m0-3.1a2.1 2.1 0 1 1 4.2 0v3.1" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

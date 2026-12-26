"use client";

import { Ellipsis, Moon, Sun, X } from "lucide-react";
import { scroll } from "motion";
import { useEffect, useRef, useState } from "react";
import { email, links, navigation } from "./profile";

export default function SiteNav() {
  const menu = useRef<HTMLDialogElement>(null);
  const brand = useRef<HTMLAnchorElement>(null);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const word = brand.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    const stop = scroll((_, { y }) => {
      if (reduced.matches || !y.velocity) return;
      word.style.transform = `rotate(${Math.max(-58, Math.min(58, y.velocity / 30))}deg)`;
      clearTimeout(timer);
      timer = window.setTimeout(() => { word.style.transform = ""; }, 140);
    });
    return () => { stop(); clearTimeout(timer); };
  }, []);

  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* Storage is optional. */ }
  }

  const close = () => menu.current?.close();
  const menuLinks = navigation.map(([label, href]) => (
    <a href={href} key={href} onClick={close}>
      <span aria-hidden="true">{Array.from(label, (letter, i) =>
        <span key={i} style={{ animationDelay: i * 23 + "ms" }}>{letter}</span>)}</span>
      <span className="sr-only">{label}</span>
    </a>
  ));

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a ref={brand} className="brand" href="/#top" aria-label="Asmit Kaushal, home">Asmit</a>
        <nav className="quick-nav" aria-label="Quick links">
          <a href="/#work">Work</a>
          <a href="/#experience">Experience</a>
          <a href="/#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="menu-toggle" aria-label="Navigation menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="menu"
            onClick={() => { menu.current?.showModal(); setOpen(true); }}>
            <Ellipsis size={22} strokeWidth={3} />
          </button>
        </div>
      </header>
      <dialog id="menu" ref={menu} className="site-menu" aria-label="Navigation" onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <div className="menu-layout">
          <button className="menu-close" aria-label="Close menu" onClick={close}>close <span><X size={23} /></span></button>
          <nav aria-label="Main navigation">
            <div className="menu-primary">{menuLinks.slice(0, 3)}</div>
            <div className="menu-secondary">{menuLinks.slice(3)}</div>
          </nav>
          <div className="menu-bottom">
            <a href={links.email}>{email}</a>
            <div><a href={links.github}>GitHub</a><a href={links.linkedin}>LinkedIn</a><a href={links.x}>X</a></div>
          </div>
        </div>
      </dialog>
    </>
  );
}

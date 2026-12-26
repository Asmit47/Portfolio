"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { type FormEvent, useState } from "react";
import { email, links } from "./profile";

export default function Contact() {
  const [copied, setCopied] = useState("");
  const [draft, setDraft] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied("Email copied");
    } catch {
      setCopied("Select the address to copy it.");
    }
  }

  function createDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const message = String(form.get("message")).trim();
    const body = `Hi Asmit,\n\n${message}\n\n${name}\n${form.get("email")}`;
    const url = `${links.email}?subject=${encodeURIComponent("Portfolio enquiry from " + name)}&body=${encodeURIComponent(body)}`;
    setDraft(url);
    window.location.href = url;
  }

  return (
    <section className="shell section contact" id="contact" aria-labelledby="contact-title">
      <div className="reveal">
        <h2 id="contact-title">Let’s talk.</h2>
        <p>Hiring an AI engineer or need help with a project? Tell me what you’re working on and where you’re stuck.</p>
        <div className="email-line">
          <a href={links.email}>{email} <ArrowUpRight size={19} /></a>
          <button type="button" className="icon-button" aria-label="Copy email address" onClick={copyEmail}>
            {copied === "Email copied" ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <span role="status">{copied}</span>
        </div>
        <div className="socials">
          <a className="text-link" href={links.linkedin}>LinkedIn <ArrowUpRight size={15} /></a>
          <a className="text-link" href={links.github}>GitHub <ArrowUpRight size={15} /></a>
          <a className="text-link" href={links.x}>X <ArrowUpRight size={15} /></a>
          <a className="text-link" href={links.resume} target="_blank" rel="noopener">Resume <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <form className="contact-form reveal" onSubmit={createDraft} onChange={() => setDraft("")}>
        <label>Your name<input name="name" required autoComplete="name" pattern=".*\S.*" maxLength={80} placeholder="What should I call you?" /></label>
        <label>Email address<input type="email" name="email" required autoComplete="email" maxLength={160} placeholder="you@company.com" /></label>
        <label>What do you have in mind?<textarea name="message" required maxLength={1500} rows={5} placeholder="A little about the role, project or problem…" /></label>
        <button className="button">Create email draft <ArrowUpRight size={19} /></button>
        {draft && <p role="status">Send the draft in your email app. If it didn’t open, <a href={draft}>try again</a> or copy my email address.</p>}
      </form>
    </section>
  );
}

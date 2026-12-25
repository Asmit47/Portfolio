import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Footer from "../footer";
import SiteNav from "../site-nav";

export const metadata: Metadata = {
  title: "World of Asmit | Asmit Kaushal",
  description: "An illustrated walk through Asmit Kaushal’s work, studies and projects in Lucknow.",
};

const stops = [
  { title: "Lucknow, India", body: "Lucknow is my home base. It’s where I study, build side projects and work with clients.", href: "/#about", label: "About me" },
  { title: "College & Binary Brain", body: "I study computer science at BBDITM. At Binary Brain, I help organize hackathons and mentor junior members.", href: "/#experience", label: "See my experience" },
  { title: "The GUVI hackathon", body: "I built HoneyPot to spot signs of a scam across a conversation. It reached the national finals, among the top 200 out of 40,000 participants.", href: "/#honeypot", label: "Explore HoneyPot" },
  { title: "What I’m building now", body: "I’m working on Harvie and exploring how agents can remember a task and pick it back up days later.", href: "/#harvie", label: "Explore Harvie" },
];

export default function World() {
  return <>
    <SiteNav />
    <main className="subpage" id="main" tabIndex={-1}>
      <div className="shell" id="top">
        <a className="text-link" href="/#about"><ArrowLeft size={16} /> Back to portfolio</a>
        <section className="subpage-intro" aria-labelledby="world-title">
          <h1 id="world-title">World of Asmit.</h1>
          <p>Come along for a short tour of the places, people and projects that shape what I build.</p>
          <figure className="journey-art">
            <Image src="/lucknow.webp" alt="An illustrated Lucknow street with Rumi Darwaza, a college, a hackathon, and a workshop" width={2172} height={724} unoptimized />
          </figure>
          <div className="journey-stops">
            {stops.map(({ title, body, href, label }) => (
              <article className="reveal" key={title}><h3>{title}</h3><p>{body}</p><a href={href} className="text-link">{label}<ArrowUpRight size={16} /></a></article>
            ))}
          </div>
        </section>
      </div>
    </main>
    <Footer />
  </>;
}

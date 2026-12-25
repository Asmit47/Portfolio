import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Contact from "../contact";
import Footer from "../footer";
import SiteNav from "../site-nav";
import { workflows } from "../profile";

export const metadata: Metadata = {
  title: "Freelance AI & Software Development | Asmit Kaushal",
  description: "Work with Asmit Kaushal on AI assistants, business automation and web development.",
};

const services = [
  { title: "AI assistants", body: "Give your team an assistant that can look up information, remember open tasks and ask for approval before taking action.", href: "/#harvie", label: "See Harvie" },
  { title: "Business automation", body: "Connect the tools you already use so routine enquiries, follow-ups and invoice checks take fewer steps.", href: "/#automation", label: "See workflows" },
  { title: "Web development", body: "Build a site or web app that helps customers find what they need and gives your team a simple way to manage enquiries.", href: "#contact", label: "Discuss a website" },
];

export default function Freelance() {
  return <>
    <SiteNav />
    <main className="subpage" id="main" tabIndex={-1}>
      <div className="shell" id="top">
        <a className="text-link" href="/#work"><ArrowLeft size={16} /> Back to portfolio</a>
        <section className="subpage-intro" aria-labelledby="freelance-title">
          <h1 id="freelance-title">Freelance development.</h1>
          <p>I'm Asmit, an AI engineer and full-stack developer in Lucknow. Tell me which task costs your team the most time, and we’ll find a practical place to start.</p>
          <a className="button" href="#contact">Tell me about your project <ArrowUpRight size={17} /></a>
        </section>
      </div>
      <section className="section shell" aria-labelledby="services-title">
        <h2 id="services-title">What I can build for you.</h2>
        <div className="service-list">{services.map(({ title, body, href, label }) => (
          <article key={title} className="reveal"><h3>{title}</h3><p>{body}</p><a className="text-link" href={href}>{label}<ArrowUpRight size={16} /></a></article>
        ))}</div>
      </section>
      <section className="section shell" aria-labelledby="recent-work-title">
        <h2 id="recent-work-title">Recent client work.</h2>
        <div className="service-list">{workflows.map(({ title, body }) => (
          <article key={title} className="reveal"><h3>{title}</h3><p>{body}</p></article>
        ))}</div>
      </section>
      <Contact />
    </main>
    <Footer />
  </>;
}

import { ArrowUpRight } from "lucide-react";
import FolderCard from "./folder-card";

export default function Showcase() {
  return (
    <>
      <article className="featured-project" aria-labelledby="feature-title">
        <div className="featured-project-copy">
          <p className="eyebrow">01 / Featured independent project</p>
          <h3 id="feature-title">Harvie</h3>
          <p>A personal work assistant that remembers unfinished tasks and can act across connected apps.</p>
          <a className="text-link" href="#harvie">Read the case study and try the sample trace <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <FolderCard
          id="harvie"
          title="Harvie case study"
          subtitle="Memory, connected tools & approval"
          action="Open sample trace"
          preview={{ src: "/harvie-public.webp", width: 720, height: 340 }}
        />
      </article>
      <h3 className="project-index-title" id="work-projects" tabIndex={-1}>More projects &amp; freelance work</h3>
      <div className="folder-grid">
        <FolderCard
          id="pushpank"
          title="Pushpank"
          subtitle="02 / Small business storefront"
          preview={{ src: "/pushpank-public.webp", width: 760, height: 286 }}
        />
        <FolderCard
          id="honeypot"
          title="HoneyPotScamBot"
          subtitle="03 / 2026 hackathon project"
          sheet="Synthetic risk indicators"
        />
        <FolderCard
          id="order-workflow"
          title="Order workflow"
          subtitle="04 / Pushpank in practice"
          sheet="Storefront → checkout → tracker → status"
          action="See workflow"
        />
        <FolderCard
          id="freelance"
          title="Freelance services"
          subtitle="05 / Services offered"
          sheet="Websites, integrations & AI workflows"
          action="See services"
        />
      </div>
    </>
  );
}

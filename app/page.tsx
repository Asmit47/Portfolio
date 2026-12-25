import { ArrowDown } from "lucide-react";
import Opening from "./identity-art";
import { experience, skills, links } from "./profile";
import Projects from "./projects";
import SiteNav from "./site-nav";
import Contact from "./contact";
import Footer from "./footer";
import Guide from "./guide";

function Skills() {
  return (
    <section className="shell section" id="skills" aria-labelledby="skills-title">
      <div className="heading-line reveal">
        <h2 id="skills-title">Tech Stack</h2>
        <p>The tools behind<br />my work.</p>
      </div>
      <div className="skills-grid">
        {skills.map(({ title, description, tools, highlighted }) => (
          <article className="reveal" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul>{tools.map(tool => (
              <li key={tool} className={highlighted.includes(tool) ? "skill-highlight" : undefined}>{tool}</li>
            ))}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="shell section" id="experience" aria-labelledby="experience-title">
      <div className="heading-line reveal">
        <h2 id="experience-title">Experience.</h2>
        <a className="text-link" href={links.resume} download>Download Resume <ArrowDown size={16} /></a>
      </div>
      <div className="timeline">
        <svg aria-hidden="true" viewBox="0 0 900 100" preserveAspectRatio="none">
          <path id="curve" d="M0 0 C150 0 150 100 300 100 S450 0 600 0 S750 100 900 100" vectorEffect="non-scaling-stroke" />
          <use href="#curve" />
        </svg>
        <ol>
          {experience.map(({ title, date, body, place }, i) => (
            <li key={title} className="reveal">
              <span className="stop" aria-hidden="true" />
              {i < 2 && <span className="status">{i ? "Ongoing" : "Current role"}</span>}
              <p className="date">{date}</p>
              <h3>{title}</h3>
              <p className="place">{place}</p>
              <p className="experience-body">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main" tabIndex={-1}>
        <Opening />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Guide />
    </>
  );
}

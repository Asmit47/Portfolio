import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { links, skills } from "./profile";
import PortraitMotion from "./portrait-motion";

const snippets = [
  `const asmit = {
  name: "Asmit Kaushal",
  role: "AI Engineer & Full-Stack Developer",
  location: "Lucknow, India",
  focus: ["agents", "automation", "AI apps"],
  experience: [
    { role: "Independent Developer",
      work: "AI & Automation" },
    { role: "Technical Co-Lead",
      society: "Binary Brain", since: 2026 },
    { role: "Young Innovators Intern",
      place: "Scaler School of Technology" }
  ],
  education: {
    degree: "B.Tech Computer Science",
    university: "AKTU", expected: 2028
  },
  projects: {
    Harvie: "A personal work assistant",
    HarnessKit: "Tools for reliable agents",
    HoneyPot: "Scam detection"
  },
  skills: ${JSON.stringify(skills.map(s => s.tools), null, 2)},
  github: "${links.github}"
}`,
  `export default function Portfolio() {
  return (
    <main>
      <header>{asmit.name}</header>
      <section>
        {asmit.experience.map(job => (
          <article key={job.role}>
            <h3>{job.role}</h3>
            <p>{job.place}</p>
          </article>
        ))}
      </section>
      <section>
        <h2>Education</h2>
        <p>{asmit.education.degree}</p>
      </section>
      <section>
        <h2>Projects</h2>
        <Showcase data={asmit.projects} />
      </section>
      <Contact />
    </main>
  )
}`,
  `from langgraph.graph import StateGraph
from fastapi import FastAPI

app = FastAPI()
agent = StateGraph(AgentState)

def next_step(state):
    if state.needs_review:
        return "confirm"
    return "respond"

agent.add_node("recall", recall)
agent.add_node("confirm", confirm)
agent.add_node("respond", respond)
graph = agent.compile()
result = graph.invoke(request)

async def remember(session):
    tasks = await session.pending()
    context = await memory.recall(tasks)
    return tasks, context

workflow = [
    "receive a request",
    "check the evidence",
    "ask for approval",
    "confirm the result"
]`,
];

export default function Opening() {
  return (
    <div className="opening" id="top">
      <section className="hero" aria-labelledby="hero-title">
        <div className="code-texture" aria-hidden="true">
          {snippets.map((snippet, i) => <pre key={i}>{snippet + "\n\n" + snippets[(i + 1) % 3]}</pre>)}
        </div>
        <div className="shell hero-stage">
          <p className="hero-name">Asmit Kaushal <span>·</span> Lucknow, India</p>
          <h1 id="hero-title" aria-label="Software Engineer">
            {["Software", "Engineer"].map((word, row) => (
              <span className="title-line" key={word} aria-hidden="true">
                <span className="title-word">
                  {Array.from(word, (letter, i) => (
                    <span key={i} style={{ animationDelay: (row * 7 + i) * 34 + "ms" }}>{letter}</span>
                  ))}
                </span>
              </span>
            ))}
          </h1>
          <div className="portrait-start">
            <a href="#about" className="portrait" aria-label="About Asmit Kaushal">
              <Image src="/asmit.jpg" alt="Asmit Kaushal" width={460} height={460} unoptimized preload />
              <Image src="/asmit.jpg" alt="" width={460} height={460} unoptimized />
            </a>
          </div>
          <div className="hero-base">
            <p>I build AI agents and automate the work that slows teams down.</p>
            <div>
              <a href="#work" className="button">Explore projects <ArrowDown size={17} /></a>
              <a href={links.resume} className="text-link" target="_blank" rel="noopener">Resume <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>
      <section className="shell bio" id="about" aria-labelledby="about-title">
        <div className="bio-identity reveal" id="biography">
          <h2 id="about-title">Hi, I’m <br />Asmit.</h2>
          <p className="bio-role">AI Engineer <br />&amp; Full-Stack Developer.</p>
          <div className="bio-location">
            <span>Based in</span>
            <strong>Lucknow, India</strong>
            <p>Open to internships &amp; freelance work</p>
            <a href={links.resume} target="_blank" rel="noopener" className="text-link">View Resume <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="portrait-end" aria-hidden="true">
          <Image src="/asmit.jpg" alt="" width={460} height={460} unoptimized />
        </div>
        <div className="bio-copy reveal">
          <p>I build <strong>AI agents</strong> that remember unfinished work and <strong>automate everyday tasks</strong> like booking appointments and checking invoices.</p>
          <a className="button" href="#contact">Work with me <ArrowUpRight size={18} /></a>
        </div>
      </section>
      <PortraitMotion />
    </div>
  );
}

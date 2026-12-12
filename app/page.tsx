import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bot,
  Braces,
  Boxes,
  CodeXml,
  Database,
  GitFork,
  PanelsTopLeft,
  Terminal,
  Workflow,
  X,
} from "lucide-react";
import FolderCard from "./folder-card";
import SampleTrace from "./sample-trace";
import SiteNav from "./site-nav";

const links = {
  harvie: "https://harvie.me",
  pushpank: "https://pushpank.vercel.app",
  pushpankSource: "https://github.com/Asmit47/Pushpank",
  github: "https://github.com/Asmit47",
  linkedin: "https://www.linkedin.com/in/asmitkaushal47",
};

const skills = [
  {
    title: "AI & agent workflows",
    body: "Agent orchestration, context retrieval, and human review.",
    items: ["LangGraph", "LangChain", "MCP", "RAG", "LangSmith", "Human review"],
  },
  {
    title: "Languages & frameworks",
    body: "APIs, integrations, and responsive interfaces.",
    items: ["Python", "TypeScript", "FastAPI", "REST", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Tools, databases & cloud",
    body: "Storage, workflow automation, and delivery.",
    items: ["PostgreSQL", "Google Sheets", "Activepieces", "Git", "Docker", "Vercel", "Render"],
  },
];

const orderFlow = [
  ["Storefront", "Browse products from the Sanity catalogue."],
  ["Checkout", "Submit an order request."],
  ["Order tracker", "The order is written to Google Sheets."],
  ["Status page", "The customer sees the owner’s latest sheet update."],
];

const services = [
  {
    icon: Workflow,
    title: "Workflow automation",
    body: "Connect forms, email, spreadsheets, CRMs and APIs. Start with one handoff, like logging a form submission in a tracker and notifying the owner.",
  },
  {
    icon: PanelsTopLeft,
    title: "Responsive websites & storefronts",
    body: "Build around one usable journey: browsing a catalogue, placing an order, or making an enquiry from any screen.",
  },
  {
    icon: Braces,
    title: "AI agents & integrations",
    body: "Give a scoped assistant context, one existing tool and a human handoff. A document intake flow or a small voice or booking pilot is a good starting point.",
  },
];

const experience = [
  {
    date: "2026–present",
    type: "Student technical society",
    title: "Technical Co-Lead",
    place: "Binary Brain",
    body: "Organize hackathons and technical sessions, mentor junior members, and help lead technical initiatives and project work.",
  },
  {
    date: "Apr–Jun 2024",
    type: "Innovation & prototyping program",
    title: "Young Innovators Internship",
    place: "Scaler School of Technology",
    body: "Worked with a team to explore problems, prototype ideas, and present our work to mentors.",
  },
  {
    date: "2024–2028 (expected)",
    type: "Education",
    title: "B.Tech Computer Science and Engineering",
    place: "Babu Banarsi Das Institute of Technology and Management",
    body: "Affiliated with Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow.",
  },
];

function ExternalLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={`text-link ${className}`} href={href}>{children} <ArrowUpRight size={16} aria-hidden="true" /></a>;
}

function Stack({ items }: { items: string[] }) {
  return <ul className="stack" aria-label="Technology stack">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function AgentPortrait({ hero = false }: { hero?: boolean }) {
  return <Image
    className={hero ? "mast-portrait" : "intro-portrait"}
    src="/agent-portrait.svg"
    alt={hero ? "Original monochrome illustration of an AI assistant" : ""}
    width={640}
    height={744}
    loading={hero ? "eager" : "lazy"}
  />;
}

function Masthead() {
  return (
    <section className="masthead" id="top" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="mast-texture" aria-hidden="true">
        <div>{"{\n  name: Asmit Kaushal\n  location: Lucknow, India\n  interests: [agents, integrations]\n  focus: [memory, tools, review]\n}\n\nworkflows: [\n  { input: request,\n    context: open tasks,\n    action: confirm }\n]\n\nselectedWork: [\n  Harvie,\n  Pushpank,\n  HoneyPotScamBot\n]\n\nContext:\n  session state\n  long-term knowledge\n  open tasks\n\nInterface:\n  Next.js, React, TypeScript\n  responsive storefronts\n  human review\n\nTools:\n  LangGraph, LangSmith\n  FastAPI, PostgreSQL\n  Sanity, Sheets\n  Git, Docker\n\nInputs → context → action\nLucknow, India\n2026"}</div>
        <div>{"function work() {\n  remember(openTasks)\n  prepare(nextAction)\n  waitForApproval()\n  report(result)\n}\n\n// Human review first.\n// Connect tools people use.\n\ncatalogue → checkout\n          → tracker\n          → status\n\nAI workflows\nResponsive storefronts\nTool integrations\n\norders: [\n  catalogue,\n  checkout,\n  owner update,\n  customer status\n]\n\nsignals: [\n  risk,\n  handle,\n  phone,\n  link\n]\n\n// Inspect the trace.\n// Confirm the action."}</div>
        <div>{"{\n  stack: [\n    LangGraph,\n    FastAPI,\n    PostgreSQL,\n    Next.js,\n    Tailwind CSS\n  ],\n  projects: [\n    personal work assistant,\n    storefront and order tracking,\n    structured risk indicators\n  ]\n}\n\nconst next = input → action\n\n// Asmit Kaushal\n// Lucknow, India\n\nWorkflows for small teams\n  forms\n  email\n  spreadsheets\n  APIs\n\nInterfaces:\n  order requests\n  owner updates\n  customer status\n\nOpen to scoped freelance\nand AI engineering internships"}</div>
      </div>
      <AgentPortrait hero />
      <div className="mast-type" aria-hidden="true">
        <span><i>&lt;</i> AI AGENTS</span><span>SOFTWARE <i>/&gt;</i></span>
      </div>
      <div className="shell mast-footer">
        <span className="mast-year">©2026</span>
        <div className="mast-side">
          <h1 className="mast-title" id="hero-title">I build AI agents and the software around them.</h1>
          <div className="hero-actions">
            <a href="#work">See my work <ArrowDownRight size={15} aria-hidden="true" /></a>
            <a href="#contact">Work with me <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseHeader({ children }: { children: React.ReactNode }) {
  return <div className="case-header">
    <p>{children}</p>
    <a className="case-close" aria-label="Close project and return to the project folders" href="#work-projects"><X size={19} aria-hidden="true" /></a>
  </div>;
}

function FooterArt() {
  const marks = [Bot, CodeXml, Workflow, Boxes, Terminal, Braces, Database, GitFork];
  return (
    <div className="footer-art" aria-hidden="true">
      <span>ASMIT.</span>
      <div className="footer-marks">
        {[...marks, ...marks, ...marks].map((Icon, index) => <div key={index}><Icon strokeWidth={1.35} /></div>)}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav github={links.github} linkedin={links.linkedin} />
      <main id="main" tabIndex={-1}>
        <Masthead />
        <section className="shell intro" id="about" aria-labelledby="intro-name" tabIndex={-1}>
          <div className="intro-identity">
            <h2 className="intro-name" id="intro-name">Hi, I’m <br className="wide-break" />Asmit.</h2>
            <p className="intro-role">AI Agents &amp;<br className="wide-break" /> Full-Stack Development.</p>
            <div className="intro-location"><span>Based in</span><strong>Lucknow, India</strong><span>Open to AI internships and scoped freelance.</span></div>
          </div>
          <AgentPortrait />
          <div className="intro-copy">
            <p className="hero-intro">I build tools that turn messy inputs into action, from an agent that remembers unfinished tasks to a storefront that sends orders to a shared tracker.</p>
            <a className="button button-primary" href="#work">Explore projects <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="skills" className="shell major-section skills-section" aria-labelledby="skills-title" tabIndex={-1}>
          <div className="section-heading">
            <h2 id="skills-title">Tech Stack</h2>
            <p>Tools behind my projects.</p>
          </div>
          <div className="skills-grid">
            {skills.map(({ title, body, items }) => <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
              <Stack items={items} />
            </article>)}
          </div>
        </section>

        <section id="work" className="shell major-section work-section" aria-labelledby="work-title" tabIndex={-1}>
          <div className="section-heading work-heading">
            <h2 id="work-title">Featured<br />Projects</h2>
            <ExternalLink href={links.github}>GitHub</ExternalLink>
          </div>
          <p className="section-intro">Three projects across AI agents, storefronts, and workflow automation. Open a folder to explore.</p>
          <div className="folder-grid" id="work-projects" tabIndex={-1}>
            <FolderCard id="harvie" title="Harvie" subtitle="Personal work assistant" preview={{ src: "/harvie-public.webp", width: 720, height: 340 }} />
            <FolderCard id="pushpank" title="Pushpank" subtitle="Storefront & order tracking" preview={{ src: "/pushpank-public.webp", width: 760, height: 286 }} />
            <FolderCard id="honeypot" title="HoneyPotScamBot" subtitle="2026 hackathon project" />
          </div>

          <article id="harvie" className="project-case feature-card" aria-labelledby="harvie-title" tabIndex={-1}>
            <CaseHeader>Independent project / 2026</CaseHeader>
            <div className="feature-top">
              <div className="feature-intro">
                <h3 id="harvie-title">Harvie</h3>
                <p className="card-lede">A personal work assistant that remembers unfinished tasks and can act across connected apps.</p>
                <ExternalLink href={links.harvie}>Visit Harvie</ExternalLink>
                <figure className="public-visual harvie-visual">
                  <Image src="/harvie-public.webp" alt="Harvie’s public landing page shows its introduction to the personal work agent" width={720} height={340} sizes="(max-width: 760px) 90vw, 430px" />
                  <figcaption>Harvie public landing page</figcaption>
                </figure>
              </div>
              <SampleTrace />
            </div>
            <div className="case-notes">
              <div>
                <p className="eyebrow card-kicker">01 / The problem</p>
                <h4>Pick up where work left off.</h4>
                <p>I built and deployed Harvie in 2026 so open goals and tasks wouldn’t disappear when a session ended. It can pick up an earlier task and create a calendar event after the person confirms.</p>
              </div>
              <div>
                <p className="eyebrow card-kicker">02 / The build</p>
                <h4>Give each kind of context a home.</h4>
                <p>A LangGraph workflow runs in a FastAPI backend with a Next.js frontend. Session state, long-term knowledge, and open tasks are stored separately. I used LangSmith to inspect retrieved context and tool calls.</p>
              </div>
              <div>
                <p className="eyebrow card-kicker">03 / What I learned</p>
                <h4>Inspect the trace. Confirm the action.</h4>
                <p>Keeping context types distinct makes it easier to see why something was retrieved. Traces help debug those decisions, and confirmation keeps the person in charge of actions.</p>
              </div>
            </div>
            <Stack items={["Python", "FastAPI", "LangGraph", "PostgreSQL", "Supermemory", "Next.js", "Clerk", "LangSmith"]} />
          </article>

          <article id="pushpank" className="project-case" aria-labelledby="pushpank-title" tabIndex={-1}>
            <CaseHeader>Storefront &amp; order tracking</CaseHeader>
            <div className="case-columns">
              <div>
              <h3 id="pushpank-title">Pushpank</h3>
              <p>A storefront for a small flower and puja supplies business. The catalogue lives in Sanity. Checkout writes order requests to Google Sheets, where the owner can update the status customers see.</p>
              <Stack items={["Next.js", "Tailwind CSS", "Google Sheets", "Sanity"]} />
              <div className="project-links"><ExternalLink href={links.pushpank}>Visit storefront</ExternalLink><ExternalLink href={links.pushpankSource}>View source</ExternalLink></div>
              </div>
              <div>
              <figure className="public-visual pushpank-visual">
                <Image src="/pushpank-public.webp" alt="Pushpank’s public storefront shows fresh flowers, garlands, and puja supplies" width={760} height={286} sizes="(max-width: 639px) 90vw, 530px" />
                <figcaption>Pushpank public storefront</figcaption>
              </figure>
              <figure className="project-example">
                <figcaption className="eyebrow">Example order · Fictional data</figcaption>
                <ol className="order-mini">
                  <li><span>01</span><strong>Storefront</strong><small>Browse fresh flowers</small></li>
                  <li><span>02</span><strong>Checkout</strong><small>Submit a request</small></li>
                  <li><span>03</span><strong>Sheet row</strong><small>DEMO-104 · Received</small></li>
                  <li><span>04</span><strong>Status update</strong><small>DEMO-104 · Confirmed</small></li>
                </ol>
              </figure>
              </div>
            </div>
          </article>

          <article id="honeypot" className="project-case" aria-labelledby="honeypot-title" tabIndex={-1}>
            <CaseHeader>Hackathon project / 2026</CaseHeader>
            <div className="case-columns">
              <div>
              <h3 id="honeypot-title">HoneyPotScamBot</h3>
              <p>A hackathon project that maintains conversational context, scores risk, and extracts payment handles, phone numbers, and links as structured indicators.</p>
              <p className="finalist">National finalist, GUVI AI Hackathon · Top 200 out of 40,000+</p>
              <Stack items={["Python", "FastAPI", "SQLite", "Streamlit"]} />
              </div>
              <figure className="project-example scam-example">
                <figcaption className="eyebrow">Sample analysis · Synthetic message</figcaption>
                <blockquote>“Pay a release fee today at payee@mock.invalid. Call +1 202-555-0142 or visit verify.example.”</blockquote>
                <dl>
                  <div><dt>Risk</dt><dd className="risk">High · urgency &amp; fee request</dd></div>
                  <div><dt>Payment handle</dt><dd>payee@mock.invalid</dd></div>
                  <div><dt>Phone</dt><dd>+1 202-555-0142</dd></div>
                  <div><dt>Link</dt><dd>verify.example</dd></div>
                </dl>
              </figure>
            </div>
          </article>
        </section>

        <section id="automation" className="shell automation-section major-section" aria-labelledby="automation-title" tabIndex={-1}>
            <div className="section-heading">
              <h2 id="automation-title">Workflow automation<br className="wide-break" /> for small teams.</h2>
              <p>Start with one routine handoff. Connect the tools you already use so the next step is clear.</p>
            </div>
            <figure className="automation-flow">
              <figcaption className="flow-caption">
                <span className="eyebrow">In practice / Pushpank</span>
                <a className="text-link" href="#pushpank">See the project <ArrowUpRight size={16} aria-hidden="true" /></a>
              </figcaption>
              <ol>
                {orderFlow.map(([title, body], index) => (
                  <li key={title}>
                    <span className="eyebrow flow-number">0{index + 1}</span>
                    <strong>{title}</strong>
                    <p>{body}</p>
                    {index < orderFlow.length - 1 && <ArrowRight size={17} className="flow-arrow" aria-hidden="true" />}
                  </li>
                ))}
              </ol>
            </figure>

            <h3 className="eyebrow services-label">Services I offer</h3>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, body }) => (
                <article key={title}>
                  <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                  <h4>{title}</h4>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <div className="workflow-cta">
              <p><strong>Have a workflow in mind?</strong> Tell me what comes in, where it needs to go, and what your team does by hand today.</p>
              <a className="button button-primary" href="#contact">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
        </section>

        <section id="experience" className="shell major-section" aria-labelledby="experience-title" tabIndex={-1}>
          <div className="section-heading">
            <h2 id="experience-title">Experience.</h2>
            <p>Student leadership, prototyping, and education.</p>
          </div>
          <div className="timeline">
            <svg className="timeline-track" viewBox="0 0 1000 130" preserveAspectRatio="none" aria-hidden="true">
              <path d="M166.7 24 C315 24 343 109 500 109 S683 39 833.3 39" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="experience-list">
              {experience.map(({ date, type, title, place, body }) => (
                <li key={title}>
                  <span className="timeline-node" aria-hidden="true" />
                  <div className="experience-meta"><p className="experience-tag">{type}</p><p>{date}</p></div>
                  <div><h3>{title}</h3><p className="experience-place">{place}</p><p className="experience-body">{body}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="about" aria-labelledby="about-title">
            <h3 id="about-title" className="eyebrow">A bit about me</h3>
            <p>I’m Asmit, a developer in Lucknow. I build around how people already work, and I’m open to AI engineering internships and scoped freelance projects.</p>
          </aside>
        </section>

        <section id="contact" className="shell contact-section" aria-labelledby="contact-title" tabIndex={-1}>
            <div className="contact-layout">
              <div>
                <h2 id="contact-title">Let’s talk.</h2>
                <p>Open to AI engineering internships and freelance work on websites, integrations, and AI workflows.</p>
                <div className="contact-links" aria-label="Contact links">
                  <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
                  <ExternalLink href={links.github}>GitHub</ExternalLink>
                </div>
              </div>
              <div className="contact-brief">
                <div><strong>What comes in?</strong><p>A form, message, file, or request.</p></div>
                <div><strong>Where should it go?</strong><p>A tracker, inbox, or existing tool.</p></div>
                <div><strong>What does your team do by hand today?</strong><p>Tell me a little about the current steps and where they get stuck.</p></div>
                <ExternalLink href={links.linkedin} className="button button-primary">Message on LinkedIn</ExternalLink>
              </div>
            </div>
        </section>
      </main>
      <footer>
        <div className="site-footer">
          <div className="shell">
            <div className="footer-grid">
              <div><p className="footer-brand">Asmit.</p><p>AI agents &amp; full-stack development.<br />Lucknow, India.</p></div>
              <div><p>Explore</p><nav aria-label="Footer navigation">
                <a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#automation">Automation</a><a href="#contact">Contact</a>
              </nav></div>
              <div><p>Get in touch</p><ExternalLink href={links.linkedin}>Find me on LinkedIn</ExternalLink><p>© 2026 Asmit Kaushal</p></div>
            </div>
            <div className="footer-end">
              <p>Thanks for stopping by.</p>
              <a href="#top" className="text-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <FooterArt />
      </footer>
    </>
  );
}

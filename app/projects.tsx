import Image from "next/image";
import { ArrowDown, ArrowUpRight, ChevronDown, X } from "lucide-react";
import FolderCard from "./folder-card";
import { links } from "./profile";
import WorkflowCase from "./workflow-case";

type Project = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  steps?: string[];
  details?: { title: string; body: string }[];
  actions: [string, string][];
  preview?: string;
  tools?: string;
  caseStudy?: boolean;
};

const projects: Project[] = [
  {
    id: "harvie",
    title: "Harvie",
    subtitle: "Personal AI assistant",
    preview: "/harvie-public.webp",
    summary: "You mentioned a meeting yesterday. Today, Harvie can pick up that thread, find the unfinished task and add it to your calendar once you confirm.",
    tools: "Python / LangGraph / FastAPI / Next.js / PostgreSQL",
    steps: ["Recall the task", "Suggest a time", "Ask for approval", "Update your calendar"],
    details: [
      { title: "How memory works", body: "I keep the current conversation, longer-term knowledge and unfinished tasks separate. That lets Harvie find a pending follow-up even after you’ve moved on to a new conversation." },
      { title: "How I check its decisions", body: "I use LangSmith to inspect what Harvie remembered and which tool it chose. You can review a proposed calendar change before Harvie acts." },
    ],
    actions: [["Visit Harvie", links.harvie]],
  },
  {
    id: "automation",
    title: "Workflow Automation",
    subtitle: "Voice AI receptionist",
    summary: "I built a voice AI receptionist that answers routine patient questions and books appointments over the phone while the clinic team is busy.",
    actions: [["Discuss your workflow", "#contact"], ["Freelance services", "/freelance"]],
    caseStudy: true,
  },
  {
    id: "harness-kit",
    title: "Harness Kit",
    subtitle: "Open-source Python library",
    summary: "An agent can sound certain even when it has missed a fact. I built four reusable LangGraph workflows to check evidence, validate data and review results.",
    tools: "Python / LangGraph / LangChain / Pydantic",
    steps: ["Read a document", "Extract fields", "Validate the schema", "Show the source text"],
    details: [
      { title: "Research and review", body: "The research workflow checks citations and flags disagreements. The review workflow compares an output against your criteria and suggests improvements." },
      { title: "Personal AI and extraction", body: "One workflow proposes actions using relevant personal context. Another returns validated fields with positions in the source document, so you can check each value." },
    ],
    actions: [["View source", links.harness]],
  },
  {
    id: "honeypot",
    title: "HoneyPot",
    subtitle: "GUVI national finalist",
    summary: "I built an AI agent that recognizes signs of a scam across a conversation and organizes suspicious payment details, phone numbers and links for review.",
    tools: "Python / FastAPI / SQLite / Streamlit",
    steps: ["Read the conversation", "Assess risk", "Identify suspicious details", "Review the evidence"],
    details: [
      { title: "Top 200 of 40,000 participants", body: "HoneyPot reached the national finals of the GUVI AI Hackathon. The project combines conversation history, risk scoring and a dashboard for reviewing suspicious details." },
      { title: "Why context matters", body: "A link on its own tells you very little. Looking at the messages leading up to it helps the agent recognize patterns like a sudden demand for payment." },
    ],
    actions: [["View source", links.honeyPot]],
  },
];

export default function Projects() {
  return (
    <section className="shell section projects" id="work" aria-labelledby="work-title">
      <div className="heading-line reveal" id="projects">
        <h2 id="work-title">Featured<br />Projects</h2>
        <a href={links.github} className="text-link">GitHub <ArrowUpRight size={16} /></a>
      </div>
      <p className="section-intro reveal">Open a folder to see how I built each project, from a personal AI assistant to a hackathon finalist.</p>
      <ul id="work-projects" className="folder-grid">
        {projects.map(project => <FolderCard key={project.id} {...project} action={project.caseStudy ? "Read case study" : "View project"} />)}
      </ul>
      {projects.map(({ id, title, subtitle, summary, tools, preview, steps, details, actions, caseStudy }) => {
        const overview = (
          <>
            <h3>{title}</h3>
            <p>{subtitle}</p>
            <p className="case-summary">{summary}</p>
            {tools && <p className="tools">{tools}</p>}
            <div className="case-actions">
              {actions.map(([text, href]) => <a key={text} className="text-link" href={href}>{text}<ArrowUpRight size={16} /></a>)}
            </div>
          </>
        );

        return (
          <article className="case" id={id} key={id} aria-label={title} tabIndex={-1}>
            <div className="case-heading">
              <p>Project details</p>
              <a className="icon-button" aria-label={`Close ${title} and return to folder`} href={`#folder-${id}`}><X size={20} /></a>
            </div>
            {caseStudy ? <WorkflowCase>{overview}</WorkflowCase> : (
              <div className="case-grid">
                {preview ? (
                  <a className="case-visual" href={links.harvie}>
                    <Image src={preview} alt="Visit Harvie’s website" width={720} height={340} unoptimized />
                  </a>
                ) : (
                  <ol className="case-visual process" aria-label="How it works">
                    {steps?.map((step, index) => <li key={step}>{index > 0 && <ArrowDown size={18} />}{step}</li>)}
                  </ol>
                )}
                <div className="case-description">
                  {overview}
                  {details?.map(({ title, body }, i) => (
                    <details key={title} open={i === 0}>
                      <summary>{title}<ChevronDown size={17} /></summary>
                      <p>{body}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}

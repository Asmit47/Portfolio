"use client";

import { ArrowUp, ArrowUpRight, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { email, links } from "./profile";

const topics = [
  { matches: /resum|résum|\bcv\b|download/, answer: "My resume covers my projects, engineering experience and education.", label: "View Resume", href: links.resume },
  { matches: /email|contact|reach|talk|connect|call me/, answer: `You can reach me at ${email}. Tell me about your project, role or idea.`, label: "Get in touch", href: "#contact" },
  { matches: /harvie|assistant|calendar|memory/, answer: "Harvie is my personal AI assistant. It remembers unfinished tasks and can act across email and calendars with your approval.", label: "Explore Harvie", href: "#harvie" },
  { matches: /harness|open source|librar/, answer: "Harness Kit is my open-source Python library. Its four workflows help agents check evidence, use personal context, extract data and review results.", label: "See Harness Kit", href: "#harness-kit" },
  { matches: /honey|hackathon|scam|award|finalist|achievement|guvi/, answer: "HoneyPot analyzes suspected scam conversations and organizes evidence for review. It was a national finalist at the GUVI AI Hackathon, in the top 200 out of 40,000 participants.", label: "See HoneyPot", href: "#honeypot" },
  { matches: /automat|clinic|invoice|whatsapp|voice|booking/, answer: "I’ve built a voice receptionist for clinics, WhatsApp follow-ups for UK businesses and a workflow for checking vendor invoices.", label: "Explore the workflows", href: "#automation" },
  { matches: /freelance|client|service|price|cost|budget|rate/, answer: "I take on freelance projects involving AI agents, business workflows and websites. Send me your goal, budget and timeline so we can discuss the scope.", label: "Freelance services", href: "/freelance" },
  { matches: /hir|available|availability|open to|recruit|opportunit|role|job|collaborat/, answer: "I’m based in Lucknow, India, and open to AI engineering internships and freelance projects.", label: "Discuss an opportunity", href: "#contact" },
  { matches: /skill|stack|technolog|tools|language|python|framework|react|backend|frontend/, answer: "I work with Python, LangGraph and FastAPI for agents and APIs, PostgreSQL for data, and TypeScript, React and Next.js for interfaces.", label: "Browse my stack", href: "#skills" },
  { matches: /experience|intern|educat|study|college|degree|university|career|school|binary brain/, answer: "I study computer science at BBDITM in Lucknow, co-lead Binary Brain and work independently on AI products. I also completed the Young Innovators Internship at Scaler School of Technology.", label: "View experience", href: "#experience" },
  { matches: /github|source code|repo/, answer: "My public work includes Harness Kit and HoneyPot. You can browse my repositories on GitHub.", label: "Visit GitHub", href: links.github },
  { matches: /project|work|built|build|agent|\bai\b|portfolio/, answer: "Start with Harvie for personal AI, Harness Kit for open-source engineering or HoneyPot for my GUVI hackathon project. The workflow automation case study covers clinic calls, WhatsApp follow-ups and invoice checks.", label: "Browse projects", href: "#work" },
  { matches: /who|asmit|yourself|about|where|location|city|based|hello|^hi\b/, answer: "I’m Asmit Kaushal, an AI engineer and full-stack developer from Lucknow, India. I build AI assistants and software for everyday business tasks.", label: "About me", href: "#about" },
];

const suggestions = ["What have you built?", "What’s your tech stack?", "Are you available?"];

function lookup(question: string) {
  return topics.find(topic => topic.matches.test(question.toLowerCase())) ?? {
    answer: "I couldn’t find that in the portfolio. Try asking about a project or a skill, or send your question to me directly.",
    label: "Email Asmit", href: links.email,
  };
}

export default function Guide() {
  const panel = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [questions, setQuestions] = useState<string[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(document.querySelector(".hero")!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [questions]);

  function ask(value: string) {
    if (!value.trim()) return;
    setQuestions(old => [...old, value.trim()]);
    setQuery("");
  }

  return (
    <>
      {visible && <button className="ask-trigger" aria-label="Ask about Asmit" aria-haspopup="dialog" onClick={() => panel.current?.showModal()}>
        <MessageCircle size={19} /><span>Ask Asmit</span>
      </button>}
      <dialog ref={panel} className="guide" aria-labelledby="guide-title" onClick={e => {
        if (e.target === e.currentTarget) panel.current?.close();
      }}>
        <div className="guide-body">
          <div className="guide-head">
            <span>A.</span>
            <div><h2 id="guide-title">Asmit’s portfolio guide</h2><p>Answers from this site and my resume</p></div>
            <button aria-label="Close guide" className="icon-button" onClick={() => panel.current?.close()}><X size={20} /></button>
          </div>
          <div ref={log} className="guide-log" role="log">
            {!questions.length && <>
              <h3>What would you like to know?</h3>
              {suggestions.map(s => <button key={s} onClick={() => ask(s)}>{s}<ArrowUpRight size={15} /></button>)}
            </>}
            {questions.map((q, index) => {
              const result = lookup(q);
              return <div key={index} className="reply">
                <p>{q}</p>
                <p>{result.answer}</p>
                <a href={result.href} className="text-link" onClick={() => panel.current?.close()}>{result.label}<ArrowUpRight size={15} /></a>
              </div>;
            })}
          </div>
          <form onSubmit={e => { e.preventDefault(); ask(query); }}>
            <input value={query} onChange={event => setQuery(event.target.value)} aria-label="Ask about Asmit" placeholder="Ask about Asmit…" maxLength={250} />
            <button disabled={!query.trim()} aria-label="Ask question"><ArrowUp size={20} /></button>
          </form>
        </div>
      </dialog>
    </>
  );
}

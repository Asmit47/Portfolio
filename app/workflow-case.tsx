"use client";

import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";
import { links } from "./profile";

const workflows = [
  {
    title: "Clinic appointments",
    steps: ["Answer the patient’s call", "Answer a question or collect booking details", "Check availability for booking requests", "Book the appointment and confirm the time"],
    body: "I built the phone conversation and connected it to the booking workflow. The agent answers routine questions during the call. When a patient wants to book, it collects the appointment details, checks available times and confirms the booking before the call ends.",
    outcome: "Patients can book in one call while front-desk staff stay with the people they’re already helping.",
  },
  {
    title: "WhatsApp enquiries",
    steps: ["Receive a WhatsApp enquiry", "Answer the initial question", "Qualify the lead", "Send a follow-up"],
    body: "I set up WhatsApp workflows for UK businesses that answer common first questions, ask qualifying questions and send follow-ups.",
    outcome: "Customers get an initial response sooner, and staff can spend more time on enquiries that need their attention.",
  },
  {
    title: "Vendor invoices",
    steps: ["Read the invoice attachment", "Validate details and detect duplicates", "Route for review or approval", "Match approved invoices to settlement records"],
    body: "I built an Activepieces workflow that validates invoice fields and totals against the attachment, detects duplicates and routes invoices for approval or exception review. The payment matching step reconciles approved invoices against supplied settlement records.",
    outcome: "The finance team can focus on exceptions and trace each matched payment back to an approved invoice.",
    source: links.vendorInvoices,
  },
];

export default function WorkflowCase({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(workflows[0]);

  return (
    <div className="case-grid">
      <figure className="case-visual workflow-visual" aria-live="polite" aria-atomic="true">
        <figcaption>{active.title}</figcaption>
        <ol className="process">
          {active.steps.map((step, index) => (
            <li key={step}>{index > 0 && <ArrowDown size={18} aria-hidden="true" />}{step}</li>
          ))}
        </ol>
      </figure>
      <div className="case-description">
        {children}
        {workflows.map((workflow, index) => (
          <details key={workflow.title} name="workflow-case" open={index === 0}
            onToggle={event => { if (event.currentTarget.open) setActive(workflow); }}>
            <summary>{workflow.title}<ChevronDown size={17} aria-hidden="true" /></summary>
            <p>{workflow.body}</p>
            <p>{workflow.outcome}</p>
            {workflow.source && <p><a className="text-link" href={workflow.source}>View invoice automation on GitHub <ArrowUpRight size={16} /></a></p>}
          </details>
        ))}
      </div>
    </div>
  );
}

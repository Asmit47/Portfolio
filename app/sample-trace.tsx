"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  LockKeyhole,
  NotebookPen,
  RotateCcw,
} from "lucide-react";

const steps = [
  {
    label: "Recall",
    icon: NotebookPen,
    title: "Find the unfinished follow-up.",
    description:
      "Harvie retrieves an open task from an earlier session: follow up with the supplier. The request picks up that task where it left off.",
    note: "Open task · Supplier follow-up",
  },
  {
    label: "Plan",
    icon: CalendarDays,
    title: "Identify the connected calendar.",
    description:
      "Harvie finds the connected calendar and drafts an event for tomorrow at 11:00. The event hasn’t been created.",
    note: "Draft event · Tomorrow, 11:00",
  },
  {
    label: "Confirm",
    icon: LockKeyhole,
    title: "Wait for a human to confirm.",
    description:
      "Harvie shows the proposed event and waits before calling the calendar tool. In this example, the person approves the draft.",
    note: "Approval · Required before creating an event",
  },
  {
    label: "Record",
    icon: CalendarCheck,
    title: "Show the resulting event.",
    description:
      "After approval, the illustrative calendar tool call creates the event. Harvie reports what was scheduled and when.",
    note: "Event created (sample) · Supplier follow-up, tomorrow at 11:00",
  },
];

export default function SampleTrace() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Icon = step.icon;

  return (
    <figure className="trace-panel" aria-labelledby="trace-title">
      <div className="trace-header">
        <span className="eyebrow"><span className="trace-dot" /> Sample trace</span>
        <span className="eyebrow trace-counter" aria-hidden="true">
          0{active + 1} / 0{steps.length}
        </span>
      </div>
      <div className="trace-body">
        <h4 id="trace-title">What happens when I ask Harvie?</h4>
        <blockquote>“Schedule my supplier follow-up for tomorrow at 11.”</blockquote>
        <div className="trace-stages" role="group" aria-label="Trace steps">
          {steps.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-current={index === active ? "step" : undefined}
              onClick={() => setActive(index)}
            >
              <span aria-hidden="true">0{index + 1}</span> {label}
            </button>
          ))}
        </div>
        <div className="trace-detail" aria-live="polite" aria-atomic="true">
          <div className="trace-icon"><Icon size={20} aria-hidden="true" /></div>
          <div>
            <span className="eyebrow detail-kicker">Step 0{active + 1} / {step.label}</span>
            <p className="trace-step-title">{step.title}</p>
            <p className="trace-description">{step.description}</p>
            <p className="trace-note">{step.note}</p>
          </div>
        </div>
      </div>
      <figcaption className="trace-footer">
        <span>Fictional example. No live tool calls.</span>
        <div role="group" aria-label="Replay controls" className="trace-controls">
          <button type="button" className="replay" onClick={() => setActive(0)}>
            <RotateCcw size={14} aria-hidden="true" /> Replay
          </button>
          <button
            type="button"
            className="trace-arrow"
            aria-label="Previous step"
            aria-disabled={active === 0}
            onClick={() => setActive((current) => Math.max(0, current - 1))}
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="trace-arrow"
            aria-label="Next step"
            aria-disabled={active === steps.length - 1}
            onClick={() => setActive((current) => Math.min(steps.length - 1, current + 1))}
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

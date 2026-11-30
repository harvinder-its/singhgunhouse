"use client";

import Link from "next/link";
import { useState } from "react";

const questions = [
  {
    q: "Do you hold an arms licence today?",
    options: [
      { label: "No, not yet", to: "new-licence" },
      { label: "Yes", next: 1 },
    ],
  },
  {
    q: "What do you need to do?",
    options: [
      { label: "My licence is expiring", to: "renewal" },
      { label: "Add or change a firearm", to: "bore-endorsement" },
      { label: "Something else", next: 2 },
    ],
  },
  {
    q: "Is a firearm passing to you from family?",
    options: [
      { label: "Yes", to: "transfer" },
      { label: "No, I just want to be prepared", to: "documents-checklist" },
    ],
  },
] as const;

const titles: Record<string, string> = {
  "new-licence": "Applying for a new licence",
  renewal: "Renewing your licence",
  transfer: "Transferring a licence",
  "bore-endorsement": "Bore endorsement",
  "documents-checklist": "Documents checklist",
};

export default function GuideFinder() {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  return (
    <div className="finder" aria-live="polite">
      {result ? (
        <div>
          <span className="finder-q">We suggest</span>
          <h3>{titles[result]}</h3>
          <div className="actions">
            <Link className="btn btn-brass" href={`/licence-help/${result}/`}>
              Read the guide
            </Link>
            <button
              className="btn btn-line"
              onClick={() => {
                setResult(null);
                setStep(0);
              }}
            >
              Start again
            </button>
          </div>
        </div>
      ) : (
        <div>
          <span className="finder-q">Question {step + 1} of 3</span>
          <h3>{questions[step].q}</h3>
          <div className="finder-opts">
            {questions[step].options.map((o) => (
              <button
                key={o.label}
                className="btn btn-line"
                onClick={() => ("to" in o ? setResult(o.to) : setStep(o.next))}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

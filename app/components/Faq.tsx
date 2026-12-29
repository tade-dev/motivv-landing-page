"use client";

import { useState } from "react";

const items = [
  {
    q: "What is a block?",
    a: "A stretch of focused time on one project: 25, 50 or 90 minutes, or your own length. You can add 15 minutes or end it early.",
  },
  {
    q: "Do I need Siri or an Apple Watch?",
    a: "No. You can start from the app, the menu bar, a widget or Control Center. Siri and the Watch are there if you want them.",
  },
  {
    q: "What does Motivv block?",
    a: "Only the apps and websites on your block list, and only during a block.",
  },
  {
    q: "What is a drift?",
    a: "Time in an app that isn’t part of the project you’re working on. Motivv counts it and, if you like, nudges you back.",
  },
  {
    q: "What happened to the work rate score?",
    a: "It’s still under every recap. We now lead with what you got done.",
  },
  {
    q: "I bought Motivv Premium. What happens now?",
    a: "Answer to come once the plan for existing Premium owners is decided.",
  },
  {
    q: "When is Windows coming?",
    a: "We’re building it now. Join the waitlist and you’ll get one email when it’s ready.",
  },
  {
    q: "How do I cancel?",
    a: "Monthly and yearly plans are managed in your App Store account settings.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section" id="faq">
      <p className="eyebrow">FAQ</p>
      <h2>Questions</h2>
      <div className="faq-list">
        {items.map((item, index) => {
          const expanded = open === index;
          return (
            <div className={`faq-item${expanded ? " open" : ""}`} key={item.q}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span>{item.q}</span>
                <i aria-hidden="true">{expanded ? "–" : "+"}</i>
              </button>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import ScrollReveal from "./ScrollReveal";

const prompts = [
  { label: "Start", text: "“Start a 50-minute deep work block on Lighthouse iOS”" },
  { label: "Extend", text: "“Add 15 minutes”" },
  { label: "Finish", text: "“End it and log it”" },
];

export default function StartFrom() {
  return (
    <section className="section" id="start">
      <ScrollReveal>
        <p className="eyebrow">Siri, Shortcuts and Focus</p>
        <h2>Start from wherever you already are.</h2>
        <p className="lede narrow">
          Ask Siri, type in Spotlight, tap the menu bar, a widget or Control Center. Or let your Work
          Focus do it: turn Focus on and Motivv offers a block, or starts one for you.
        </p>
      </ScrollReveal>
      <div className="prompt-stack">
        {prompts.map((prompt) => (
          <ScrollReveal className="prompt" key={prompt.label}>
            <span>{prompt.label}</span>
            <p>{prompt.text}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

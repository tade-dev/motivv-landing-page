import ScrollReveal from "./ScrollReveal";

const cards = [
  {
    title: "On your devices",
    body: "Your blocks and recaps stay on your Mac and sync through your own private iCloud. No Motivv account.",
  },
  {
    title: "Nothing to see",
    body: "No analytics servers and no third-party data sharing. We can’t see your work.",
  },
  {
    title: "You’re in charge",
    body: "Turn app tracking off, export everything as CSV, or delete it all at any time.",
  },
];

export default function Privacy() {
  return (
    <section className="section" id="privacy">
      <ScrollReveal>
        <p className="eyebrow">Privacy</p>
        <h2>Private by default.</h2>
      </ScrollReveal>
      <div className="privacy-grid">
        {cards.map((card) => (
          <ScrollReveal className="privacy-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

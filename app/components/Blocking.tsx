import ScrollReveal from "./ScrollReveal";
import AppShot from "./AppShot";

export default function Blocking() {
  return (
    <section className="section split" id="blocking">
      <ScrollReveal className="split-copy">
        <p className="eyebrow">Blocking</p>
        <h2>Distractions stay closed until you’re done.</h2>
        <p className="lede">
          Choose the apps and sites that pull you away. During a block they’re paused, and you’re
          reminded what you’re working on instead.
        </p>
        <ul className="plain-list">
          <li>Gentle. Open it anyway if you must; it counts as a drift in your recap.</li>
          <li>Strict. It stays closed until the block ends.</li>
          <li>Per project. Different lists for coding, writing or decks.</li>
        </ul>
      </ScrollReveal>
      <ScrollReveal className="split-visual">
        <AppShot
          name="blocking"
          alt="Motivv Blocking, with the Social and news list set to Gentle"
        />
      </ScrollReveal>
    </section>
  );
}

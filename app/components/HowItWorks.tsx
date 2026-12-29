import ScrollReveal from "./ScrollReveal";
import AppShot from "./AppShot";

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <ScrollReveal>
        <p className="eyebrow">How it works</p>
        <h2>Three steps. Every block.</h2>
      </ScrollReveal>
      <div className="steps">
        <ScrollReveal className="step">
          <p className="step-kicker">1 · Name it</p>
          <h3>Say what you’re working on.</h3>
          <p>
            Pick a project and a length, or just say “Start a 50-minute block on Lighthouse iOS.”
          </p>
          <AppShot
            name="step-today"
            alt="Motivv Today, ready to start a 50-minute block on Lighthouse iOS"
            width={1680}
            height={1260}
          />
        </ScrollReveal>
        <ScrollReveal className="step">
          <p className="step-kicker">2 · Protect it</p>
          <h3>Distractions stay closed.</h3>
          <p>The apps and sites you choose are paused until the block ends. Drift, and you get a gentle nudge.</p>
          <AppShot
            name="step-shield"
            alt="Motivv shield saying Messages is paused for the Lighthouse iOS block"
            width={940}
            height={760}
          />
        </ScrollReveal>
        <ScrollReveal className="step">
          <p className="step-kicker">3 · See what got done</p>
          <h3>A recap in plain words.</h3>
          <p>How long, on what, and where your attention went. No score to decode.</p>
          <AppShot
            name="step-recap"
            alt="Motivv recap for a Lighthouse iOS block, with time by app and two drifts"
            width={960}
            height={1000}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

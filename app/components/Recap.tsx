import ScrollReveal from "./ScrollReveal";
import AppShot from "./AppShot";

export default function Recap() {
  return (
    <section className="section split reverse" id="recap">
      <ScrollReveal className="split-visual">
        <AppShot
          name="recap"
          alt="Motivv recap: time on Lighthouse iOS, drifts, and where the minutes went"
        />
      </ScrollReveal>
      <ScrollReveal className="split-copy">
        <p className="eyebrow">The recap</p>
        <h2>Know what you actually got done.</h2>
        <p className="lede">
          When a block ends, Motivv tells you in one line: how long, on what, and where your attention
          went. Add a note if you like. Your work rate is still there, one line underneath.
        </p>
        <p className="lede">
          At the end of the day, Wrap up my day puts it together: deep work per project, your longest
          stretch and where the drifts went.
        </p>
      </ScrollReveal>
    </section>
  );
}

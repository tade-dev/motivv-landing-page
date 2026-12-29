import ScrollReveal from "./ScrollReveal";
import WaitlistForm from "./WaitlistForm";

export default function Windows() {
  return (
    <section className="section" id="windows">
      <ScrollReveal>
        <p className="eyebrow">Windows</p>
        <h2>Coming to Windows.</h2>
        <p className="lede">
          The same blocks and recaps, built for Windows 11. Start from the tray, or press Ctrl + Alt +
          Space anywhere and type what you’re working on.
        </p>
        <WaitlistForm />
      </ScrollReveal>
    </section>
  );
}

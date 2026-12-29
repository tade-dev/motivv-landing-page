import ScrollReveal from "./ScrollReveal";

const faces = [
  {
    src: "/shots/watch-live.png",
    label: "Live block",
    alt: "Motivv on Apple Watch showing 32 minutes left on Lighthouse iOS",
  },
  {
    src: "/shots/watch-drift.png",
    label: "Gentle drift tap",
    alt: "Motivv on Apple Watch saying Drifted to Messages, with Back to It",
  },
  {
    src: "/shots/watch-recap.png",
    label: "Recap",
    alt: "Motivv on Apple Watch recap: 47 min on Lighthouse iOS",
  },
];

export default function Watch() {
  return (
    <section className="section" id="watch">
      <ScrollReveal>
        <p className="eyebrow">Apple Watch</p>
        <h2>On your wrist, too.</h2>
        <p className="lede narrow">
          Start or end a block, see the time left at a glance, and feel a gentle tap when you drift.
        </p>
      </ScrollReveal>
      <div className="watch-row">
        {faces.map((face) => (
          <ScrollReveal className="watch" key={face.label}>
            <img className="watch-shot" src={face.src} alt={face.alt} width={416} height={496} />
            <p>{face.label}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

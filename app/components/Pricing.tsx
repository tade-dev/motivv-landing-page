import ScrollReveal from "./ScrollReveal";

const APP_STORE = "https://apps.apple.com/gb/app/motivv/id6763412889?mt=12";

const plans = [
  {
    name: "Monthly",
    price: "£6.99",
    cadence: "per month",
    note: "Cancel any time in your App Store settings.",
    featured: false,
  },
  {
    name: "Yearly",
    price: "£34.99",
    cadence: "per year",
    note: "Billed once a year.",
    featured: true,
  },
  {
    name: "Lifetime",
    price: "£79.99",
    cadence: "one time",
    note: "Pay once, keep Pro.",
    featured: false,
  },
];

const chips = [
  "Unlimited projects",
  "App and site blocking",
  "Apple Watch app",
  "Full history and CSV export",
];

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <ScrollReveal>
        <p className="eyebrow">Pricing</p>
        <h2>Pick how you pay.</h2>
        <p className="lede narrow">Every plan unlocks Motivv Pro.</p>
      </ScrollReveal>
      <div className="plans">
        {plans.map((plan) => (
          <ScrollReveal className={`plan${plan.featured ? " featured" : ""}`} key={plan.name}>
            <p className="plan-name">{plan.name}</p>
            <p className="plan-price">{plan.price}</p>
            <p className="plan-cadence">{plan.cadence}</p>
            <p className="plan-note">{plan.note}</p>
            <a className={plan.featured ? "btn-primary" : "btn-ghost"} href={APP_STORE}>
              Get Motivv
            </a>
          </ScrollReveal>
        ))}
      </div>
      <div className="chips">
        {chips.map((chip) => (
          <span key={chip}>{chip}</span>
        ))}
      </div>
    </section>
  );
}

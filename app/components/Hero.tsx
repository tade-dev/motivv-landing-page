"use client";

import { useEffect, useState } from "react";
import AppShot from "./AppShot";
import WaitlistForm from "./WaitlistForm";

const APP_STORE = "https://apps.apple.com/gb/app/motivv/id6763412889?mt=12";

export default function Hero() {
  const [windows, setWindows] = useState(false);

  useEffect(() => {
    setWindows(/Windows/i.test(navigator.userAgent));
  }, []);

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">
          {windows ? "Motivv for Windows is on the way" : "For Mac and Apple Watch"}
        </p>
        <h1>Say what you’re working on. Motivv protects the time.</h1>
        <p className="lede">
          Start a focus block on a project. Motivv keeps distractions out while you work, then tells
          you plainly what you got done.
        </p>
        {windows ? (
          <WaitlistForm compact />
        ) : (
          <div className="hero-ctas">
            <a className="btn-primary" href={APP_STORE}>
              Download on the Mac App Store
            </a>
            <a className="btn-text" href="#windows">
              On Windows? Join the waitlist →
            </a>
          </div>
        )}
      </div>

      <div className="hero-stage">
        <AppShot
          className="hero-mac"
          name="block"
          alt="Motivv on Mac during a 50-minute Lighthouse iOS block, with 32 minutes left"
        />
      </div>
    </section>
  );
}

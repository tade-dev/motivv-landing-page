import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Blocking from "./components/Blocking";
import Recap from "./components/Recap";
import StartFrom from "./components/StartFrom";
import Watch from "./components/Watch";
import Windows from "./components/Windows";
import Pricing from "./components/Pricing";
import Privacy from "./components/Privacy";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Blocking />
      <Recap />
      <StartFrom />
      <Watch />
      <Windows />
      <Pricing />
      <Privacy />
      <Faq />
      <Footer />
    </>
  );
}

import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Pricing from "@/components/Pricing";
import Schedule from "@/components/Schedule";
import Queue from "@/components/Queue";
import Contact from "@/components/Contact";
import CandyDecorations from "@/components/CandyDecorations";

export default function Home() {
  return (
    <>
      <Hero />
      <CandyDecorations />
      <About />
      <Gallery />
      <Pricing />
      <Schedule />
      <Queue />
      <Contact />
    </>
  );
}

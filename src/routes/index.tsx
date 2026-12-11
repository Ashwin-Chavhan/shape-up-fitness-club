import { createFileRoute } from "@tanstack/react-router";
import { useLenisAndGsap } from "@/lib/use-lenis";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Programs } from "@/components/site/Programs";
import { Trainers } from "@/components/site/Trainers";
import { Pricing } from "@/components/site/Pricing";
import { BmiCalculator } from "@/components/site/BmiCalculator";
import { Gallery } from "@/components/site/Gallery";
import { Statistics } from "@/components/site/Statistics";
import { Testimonials } from "@/components/site/Testimonials";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Marquee } from "@/components/site/Marquee";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shape Up Fitness Club — Premium Gym, Coaching & Recovery" },
      { name: "description", content: "A premium fitness club with elite coaching, world-class equipment, recovery suites and a community that shows up. Train, recover, transform." },
      { property: "og:title", content: "Shape Up Fitness Club — Forge a stronger version" },
      { property: "og:description", content: "Elite coaching, premium equipment and a community that shows up — every single day." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  component: Home,
});

function Home() {
  useLenisAndGsap();
  return (
    <main className="relative noise">
      <Nav />
      <Hero />
      <About />
      <WhyChooseUs />
      <Programs />
      <Marquee />
      <Trainers />
      <Pricing />
      <BmiCalculator />
      <Statistics />
      <Gallery />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}

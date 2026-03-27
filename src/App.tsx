import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WaterEffect } from "./components/WaterEffect";
import { motion, useScroll, useSpring } from "motion/react";
import { Builder } from '@builder.io/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative bg-white font-sans selection:bg-blue-500 selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      <WaterEffect />
      
      <main>
        <Hero 
          title="The Art of Master Plumbing"
          subtitle="Bespoke water solutions for the world's most distinguished residences. Where engineering meets elegance."
        />
        
        <Services 
          title="Curated Services"
          subtitle="From smart home integration to artisanal fixture installation, we handle every detail with absolute precision."
        />
        
        <About 
          title="A Legacy of Flow"
          description="AquaFlow was founded on a simple principle: plumbing is the lifeblood of a home. We treat every pipe, valve, and fixture as a piece of a larger masterpiece, ensuring silent operation and flawless performance."
        />
        
        <Testimonials 
          title="Voices of Satisfaction"
        />
        
        <Contact 
          title="Elevate Your Standards"
          subtitle="Our concierge team is ready to discuss your next high-end project. Reach out for a private consultation."
        />
      </main>
      
      <Footer 
        logoText="AQUAFLOW"
        description="The premier choice for luxury residential plumbing and smart water management systems."
      />
    </div>
  );
}

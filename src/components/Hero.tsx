import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HeroProps } from "../types";
import { Builder } from '@builder.io/react';

export const Hero = ({
  title = "Precision Plumbing for Premium Homes",
  subtitle = "Experience the flow of perfection with our master-crafted plumbing solutions.",
  ctaText = "Request a Consultation",
  ctaHref = "#contact",
  backgroundImage = "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000",
}: Partial<HeroProps>) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
      id="home"
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src={backgroundImage}
          alt="Premium Plumbing"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-20 text-center px-4 max-w-5xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {subtitle}
        </motion.p>
        <motion.a
          href={ctaHref}
          className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-blue-500 hover:text-white transition-colors duration-300 transform hover:scale-105"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {ctaText}
        </motion.a>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-white rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

Builder.registerComponent(Hero, {
  name: 'Hero',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'Precision Plumbing for Premium Homes' },
    { name: 'subtitle', type: 'string', defaultValue: 'Experience the flow of perfection with our master-crafted plumbing solutions.' },
    { name: 'ctaText', type: 'string', defaultValue: 'Request a Consultation' },
    { name: 'ctaHref', type: 'string', defaultValue: '#contact' },
    { name: 'backgroundImage', type: 'file', defaultValue: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000' },
  ],
});

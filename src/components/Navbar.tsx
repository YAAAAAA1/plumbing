import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Builder } from '@builder.io/react';
import { NavbarProps } from "../types";

export const Navbar = ({
  logoText = "AquaFlow",
  navItems = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  ctaText = "Book Now",
  ctaHref = "#contact",
}: Partial<NavbarProps>) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/80 backdrop-blur-lg py-4 shadow-sm" : "bg-transparent py-8"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className={`text-2xl font-bold tracking-tighter transition-colors ${isScrolled ? "text-black" : "text-white"}`}>
          {logoText}
        </a>

        <div className="hidden md:flex gap-10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                isScrolled ? "text-black/60 hover:text-blue-600" : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href={ctaHref}
          className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
            isScrolled
              ? "bg-black text-white hover:bg-blue-600"
              : "bg-white text-black hover:bg-blue-500 hover:text-white"
          }`}
        >
          {ctaText}
        </a>
      </div>
    </motion.nav>
  );
};

Builder.registerComponent(Navbar, {
  name: 'Navbar',
  inputs: [
    { name: 'logoText', type: 'string', defaultValue: 'AquaFlow' },
    {
      name: 'navItems',
      type: 'list',
      subFields: [
        { name: 'label', type: 'string' },
        { name: 'href', type: 'string' },
      ],
      defaultValue: [
        { label: "Services", href: "#services" },
        { label: "About", href: "#about" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Contact", href: "#contact" },
      ]
    },
    { name: 'ctaText', type: 'string', defaultValue: 'Book Now' },
    { name: 'ctaHref', type: 'string', defaultValue: '#contact' },
  ],
});

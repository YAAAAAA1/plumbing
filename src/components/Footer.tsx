import { motion } from "motion/react";
import { FooterProps } from "../types";
import { Builder } from '@builder.io/react';

export const Footer = ({
  logoText = "AquaFlow",
  description = "Redefining luxury plumbing through precision, innovation, and master craftsmanship.",
  navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks = [
    { platform: "Instagram", href: "#" },
    { platform: "LinkedIn", href: "#" },
    { platform: "Houzz", href: "#" },
  ],
  copyright = "© 2026 AquaFlow Master Plumbing. All rights reserved.",
}: Partial<FooterProps>) => {
  return (
    <footer className="bg-black text-white py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="text-3xl font-bold mb-6 tracking-tighter">{logoText}</div>
            <p className="text-white/50 max-w-sm leading-relaxed">
              {description}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/30">Navigation</h4>
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/70 hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/30">Social</h4>
            <ul className="space-y-4">
              {socialLinks.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-blue-400 transition-colors"
                  >
                    {link.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/30 text-sm">{copyright}</div>
          <div className="flex gap-8 text-sm text-white/30">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

Builder.registerComponent(Footer, {
  name: 'Footer',
  inputs: [
    { name: 'logoText', type: 'string', defaultValue: 'AquaFlow' },
    { name: 'description', type: 'string', defaultValue: 'Redefining luxury plumbing through precision, innovation, and master craftsmanship.' },
    {
      name: 'navItems',
      type: 'list',
      subFields: [
        { name: 'label', type: 'string' },
        { name: 'href', type: 'string' },
      ],
      defaultValue: [
        { label: "Home", href: "#home" },
        { label: "Services", href: "#services" },
        { label: "About", href: "#about" },
        { label: "Contact", href: "#contact" },
      ]
    },
    {
      name: 'socialLinks',
      type: 'list',
      subFields: [
        { name: 'platform', type: 'string' },
        { name: 'href', type: 'string' },
      ],
      defaultValue: [
        { platform: "Instagram", href: "#" },
        { platform: "LinkedIn", href: "#" },
        { platform: "Houzz", href: "#" },
      ]
    },
    { name: 'copyright', type: 'string', defaultValue: '© 2026 AquaFlow Master Plumbing. All rights reserved.' },
  ],
});

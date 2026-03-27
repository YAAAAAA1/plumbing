import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AboutProps } from "../types";
import { Builder } from '@builder.io/react';

export const About = ({
  title = "Excellence in Every Drop",
  description = "With over two decades of experience, AquaFlow has redefined the standards of plumbing. We combine traditional craftsmanship with cutting-edge technology to deliver results that are as beautiful as they are functional.",
  image = "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200",
  stats = [
    { label: "Years Experience", value: "25+" },
    { label: "Projects Completed", value: "1.2k" },
    { label: "Master Plumbers", value: "15" },
  ],
}: Partial<AboutProps>) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={ref} className="py-24 bg-gray-50 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              style={{ y }}
              className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={image}
                alt="About AquaFlow"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-0" />
          </div>

          <div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-black mb-8 tracking-tight"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {title}
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600 mb-12 leading-relaxed"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {description}
            </motion.p>

            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(About, {
  name: 'About',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'Excellence in Every Drop' },
    { name: 'description', type: 'string', defaultValue: 'With over two decades of experience, AquaFlow has redefined the standards of plumbing. We combine traditional craftsmanship with cutting-edge technology to deliver results that are as beautiful as they are functional.' },
    { name: 'image', type: 'file', defaultValue: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200' },
    {
      name: 'stats',
      type: 'list',
      subFields: [
        { name: 'label', type: 'string' },
        { name: 'value', type: 'string' },
      ],
      defaultValue: [
        { label: "Years Experience", value: "25+" },
        { label: "Projects Completed", value: "1.2k" },
        { label: "Master Plumbers", value: "15" },
      ]
    },
  ],
});

import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { ServicesProps } from "../types";
import { Builder } from '@builder.io/react';

const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (LucideIcons as any)[name] || LucideIcons.Droplets;
  return <Icon className={className} />;
};

export const Services = ({
  title = "Our Specialized Services",
  subtitle = "We provide comprehensive plumbing solutions with a focus on quality and longevity.",
  services = [
    {
      id: "1",
      title: "Luxury Installations",
      description: "Custom fixture installations for high-end kitchens and bathrooms.",
      iconName: "Bath",
      image: "https://images.unsplash.com/photo-1507652313519-d45101a44ad2?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "2",
      title: "Smart Water Systems",
      description: "Intelligent leak detection and water conservation technology.",
      iconName: "Cpu",
      image: "https://images.unsplash.com/photo-1558389186-438424b00a32?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "3",
      title: "Master Pipework",
      description: "Expert copper and PEX piping solutions for new builds and renovations.",
      iconName: "Pipette",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
    },
  ],
}: Partial<ServicesProps>) => {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {title}
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl bg-gray-50 aspect-[4/5]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="mb-4 p-3 bg-white/10 backdrop-blur-md rounded-xl w-fit">
                  <DynamicIcon name={service.iconName} className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(Services, {
  name: 'Services',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'Our Specialized Services' },
    { name: 'subtitle', type: 'string', defaultValue: 'We provide comprehensive plumbing solutions with a focus on quality and longevity.' },
    {
      name: 'services',
      type: 'list',
      subFields: [
        { name: 'title', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'iconName', type: 'string' },
        { name: 'image', type: 'file' },
      ],
      defaultValue: [
        {
          title: "Luxury Installations",
          description: "Custom fixture installations for high-end kitchens and bathrooms.",
          iconName: "Bath",
          image: "https://images.unsplash.com/photo-1507652313519-d45101a44ad2?auto=format&fit=crop&q=80&w=800",
        },
        {
          title: "Smart Water Systems",
          description: "Intelligent leak detection and water conservation technology.",
          iconName: "Cpu",
          image: "https://images.unsplash.com/photo-1558389186-438424b00a32?auto=format&fit=crop&q=80&w=800",
        },
        {
          title: "Master Pipework",
          description: "Expert copper and PEX piping solutions for new builds and renovations.",
          iconName: "Pipette",
          image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
        },
      ]
    },
  ],
});

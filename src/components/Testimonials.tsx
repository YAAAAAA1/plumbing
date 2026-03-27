import { motion } from "motion/react";
import { TestimonialsProps } from "../types";
import { Builder } from '@builder.io/react';

export const Testimonials = ({
  title = "What Our Clients Say",
  testimonials = [
    {
      id: "1",
      name: "Sarah Jenkins",
      role: "Homeowner, Beverly Hills",
      content: "AquaFlow transformed our master bath into a spa-like retreat. Their attention to detail is unmatched in the industry.",
      avatar: "https://i.pravatar.cc/150?u=sarah",
    },
    {
      id: "2",
      name: "Michael Chen",
      role: "Architect, Studio Chen",
      content: "As an architect, I demand precision. AquaFlow is the only plumbing firm I trust with my high-end residential projects.",
      avatar: "https://i.pravatar.cc/150?u=michael",
    },
    {
      id: "3",
      name: "Elena Rodriguez",
      role: "Interior Designer",
      content: "The flow and aesthetic of their installations are perfect. They truly understand the intersection of utility and design.",
      avatar: "https://i.pravatar.cc/150?u=elena",
    },
  ],
}: Partial<TestimonialsProps>) => {
  return (
    <section className="py-24 bg-black text-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-20 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="mb-6 text-blue-400">
                <svg
                  width="40"
                  height="30"
                  viewBox="0 0 40 30"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M11.4286 0L14.2857 2.85714C10.4762 6.66667 8.57143 10.4762 8.57143 14.2857H17.1429V30H0V14.2857C0 9.52381 1.90476 4.7619 5.71429 0H11.4286ZM34.2857 0L37.1429 2.85714C33.3333 6.66667 31.4286 10.4762 31.4286 14.2857H40V30H22.8571V14.2857C22.8571 9.52381 24.7619 4.7619 28.5714 0H34.2857Z" />
                </svg>
              </div>
              <p className="text-lg text-white/80 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-white/50">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(Testimonials, {
  name: 'Testimonials',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'What Our Clients Say' },
    {
      name: 'testimonials',
      type: 'list',
      subFields: [
        { name: 'name', type: 'string' },
        { name: 'role', type: 'string' },
        { name: 'content', type: 'string' },
        { name: 'avatar', type: 'file' },
      ],
      defaultValue: [
        {
          name: "Sarah Jenkins",
          role: "Homeowner, Beverly Hills",
          content: "AquaFlow transformed our master bath into a spa-like retreat. Their attention to detail is unmatched in the industry.",
          avatar: "https://i.pravatar.cc/150?u=sarah",
        },
        {
          name: "Michael Chen",
          role: "Architect, Studio Chen",
          content: "As an architect, I demand precision. AquaFlow is the only plumbing firm I trust with my high-end residential projects.",
          avatar: "https://i.pravatar.cc/150?u=michael",
        },
        {
          name: "Elena Rodriguez",
          role: "Interior Designer",
          content: "The flow and aesthetic of their installations are perfect. They truly understand the intersection of utility and design.",
          avatar: "https://i.pravatar.cc/150?u=elena",
        },
      ]
    },
  ],
});

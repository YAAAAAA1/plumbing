import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { ContactProps } from "../types";
import { Builder } from '@builder.io/react';

export const Contact = ({
  title = "Start Your Project",
  subtitle = "Ready to elevate your home's plumbing? Contact us for a bespoke consultation.",
  email = "concierge@aquaflow.com",
  phone = "+1 (555) 000-FLOW",
  address = "90210 Luxury Way, Beverly Hills, CA",
}: Partial<ContactProps>) => {
  return (
    <section className="py-24 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-black mb-6 tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {title}
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600 mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {subtitle}
            </motion.p>

            <div className="space-y-8">
              <motion.div
                className="flex items-center gap-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest font-bold">Email</div>
                  <div className="text-xl font-semibold">{email}</div>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest font-bold">Phone</div>
                  <div className="text-xl font-semibold">{phone}</div>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest font-bold">Address</div>
                  <div className="text-xl font-semibold">{address}</div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.form
            className="p-10 rounded-3xl bg-gray-50 border border-gray-100"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase mb-2">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Last Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Email Address</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Message</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
                placeholder="Tell us about your project..."
              />
            </div>
            <button className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-blue-600 transition-colors duration-300">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(Contact, {
  name: 'Contact',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'Start Your Project' },
    { name: 'subtitle', type: 'string', defaultValue: 'Ready to elevate your home\'s plumbing? Contact us for a bespoke consultation.' },
    { name: 'email', type: 'string', defaultValue: 'concierge@aquaflow.com' },
    { name: 'phone', type: 'string', defaultValue: '+1 (555) 000-FLOW' },
    { name: 'address', type: 'string', defaultValue: '90210 Luxury Way, Beverly Hills, CA' },
  ],
});

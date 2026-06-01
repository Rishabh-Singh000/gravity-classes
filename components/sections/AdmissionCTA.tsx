"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { CONTACT, STATS } from "@/lib/data";
import { fadeUp } from "@/lib/animations";

export default function AdmissionCTA() {
  return (
    <section className="py-20 bg-dark-blue relative overflow-hidden" id="contact">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 80% 20%, var(--primary) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4"
        >
          Ready to Begin Your Journey?
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto"
        >
          Join thousands of Gravity students who cracked JEE & NEET. Your success story starts here.
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#"
            className="bg-primary text-dark font-heading font-bold px-10 py-3.5 rounded-lg text-lg inline-flex items-center gap-2 hover:bg-primary-dark transition-all pulse-glow"
          >
            Enquire Now <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href={`tel:${CONTACT.phone}`}
            className="border-2 border-white text-white font-heading font-semibold px-10 py-3.5 rounded-lg text-lg inline-flex items-center gap-2 hover:bg-white hover:text-dark transition-all"
          >
            <Phone className="w-5 h-5" /> Call: {CONTACT.phone}
          </a>
        </motion.div>

        {/* Trust Signals */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-heading font-bold text-primary">{stat.value}</div>
              <div className="text-gray-400 text-xs">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

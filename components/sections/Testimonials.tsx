"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            What Our Students Say
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
              >
                <div className="aspect-video bg-gradient-to-br from-dark-blue/70 to-dark/80 flex items-center justify-center relative group cursor-pointer">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-14 h-14 bg-primary rounded-full flex items-center justify-center"
                  >
                    <Play className="w-6 h-6 text-dark ml-0.5" fill="currentColor" />
                  </motion.div>
                  <div className="absolute top-3 left-3 bg-white text-dark text-xs font-semibold px-2 py-0.5 rounded">
                    Play
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-bold text-dark">{t.name}</h4>
                  <p className="text-text-light text-sm">{t.exam}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

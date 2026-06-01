"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FACULTY } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Faculty() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Our Expert Faculty
          </h2>
          <p className="text-text-light mt-4 max-w-2xl mx-auto">
            100+ Expert Faculty including IITians, NITians, Doctors & PhD Holders
          </p>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {FACULTY.map((faculty) => (
            <motion.div
              key={faculty.name}
              variants={staggerItem}
              whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group"
            >
              <div className="relative h-48 bg-gradient-to-br from-dark-blue/20 to-dark/10 overflow-hidden">
                {faculty.image ? (
                  <Image
                    src={faculty.image}
                    alt={faculty.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center font-heading font-bold text-primary text-2xl">
                      {faculty.initials}
                    </div>
                  </div>
                )}
              </div>
              <div className="p-5 text-center">
                <h4 className="font-heading font-bold text-dark text-lg mb-1">{faculty.name}</h4>
                <p className="text-primary text-sm font-semibold mb-2">{faculty.subject}</p>
                <div className="flex items-center justify-center gap-3 text-xs text-text-light">
                  <span className="bg-gray-100 px-2 py-0.5 rounded-full">{faculty.experience}</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded-full">{faculty.credentials}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

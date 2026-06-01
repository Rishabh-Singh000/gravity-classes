"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Trophy, Medal, ArrowRight } from "lucide-react";
import { TOPPERS } from "@/lib/data";
import { IMAGES } from "@/lib/images";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Results() {
  return (
    <section className="py-20 bg-white" id="results">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Our Stars — JEE & NEET Toppers
          </h2>
          <p className="text-text-light mt-4 max-w-2xl mx-auto">
            Celebrating our students who achieved extraordinary results and made us proud
          </p>
        </div>

        {/* Result Banner Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { src: IMAGES.toppers.jeeMain2025Results, alt: "JEE Main 2025 Toppers Results", span: "lg:col-span-2 lg:row-span-2" },
            { src: IMAGES.toppers.jeeAdvanced2024, alt: "JEE Advanced 2024 Results" },
            { src: IMAGES.toppers.neet2024, alt: "NEET 2024 Selections" },
            { src: IMAGES.toppers.jeeMain2024Session1, alt: "JEE Main 2024 Session 1" },
            { src: IMAGES.toppers.neet2023, alt: "NEET 2023 Selections" },
          ].map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-xl overflow-hidden border border-gray-100 shadow-sm ${img.span || ""}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={400}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>

        {/* Featured Topper - Ojas Singhal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden mb-10 bg-gradient-to-r from-dark-blue to-[#152845] p-6 md:p-10"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden flex-shrink-0 border-4 border-primary">
              <Image src={IMAGES.toppers.ojasSinghal} alt="Ojas Singhal" fill className="object-cover" />
            </div>
            <div className="text-center md:text-left text-white">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <Trophy className="w-5 h-5 text-primary" />
                <span className="text-primary font-semibold uppercase tracking-wider text-sm">Featured Topper</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-1">Ojas Singhal</h3>
              <p className="text-xl text-primary font-heading font-bold mb-2">99.973 Percentile</p>
              <p className="text-gray-300">JEE Main 2026 · Lucknow City Topper</p>
            </div>
            <Medal className="hidden md:block w-16 h-16 text-primary/30 ml-auto" />
          </div>
        </motion.div>

        {/* Topper Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {TOPPERS.slice(1).map((topper) => (
            <motion.div
              key={topper.name}
              variants={staggerItem}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-4">
                {topper.image ? (
                  <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    <Image src={topper.image} alt={topper.name} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center font-heading font-bold text-primary text-lg flex-shrink-0">
                    {topper.initials}
                  </div>
                )}
                <div>
                  <h4 className="font-heading font-bold text-dark">{topper.name}</h4>
                  <p className="text-primary text-sm font-semibold">{topper.exam} · {topper.rank}</p>
                </div>
              </div>
              <p className="text-text-light text-sm italic">&ldquo;{topper.quote}&rdquo;</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <a
            href="https://gravityclasses.org/results/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-heading font-semibold hover:text-primary-dark transition-colors inline-flex items-center gap-1"
          >
            View All Results <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

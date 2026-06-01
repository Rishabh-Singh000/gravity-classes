"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Trophy } from "lucide-react";
import { STATS } from "@/lib/data";
import { IMAGES } from "@/lib/images";
import { fadeUp, slideInLeft, slideInRight, staggerContainer, staggerItem } from "@/lib/animations";
import CountUp from "@/components/ui/CountUp";

export default function Hero() {
  return (
    <section className="relative min-h-[650px] md:min-h-[700px] flex items-center bg-dark-blue overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-[#0d2740] to-[#152040]" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, var(--primary) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div variants={slideInLeft} initial="hidden" animate="visible">
            <motion.span
              variants={fadeUp}
              className="inline-block bg-primary/20 text-primary border border-primary/30 text-sm font-semibold px-4 py-1.5 rounded-full mb-6"
            >
              Lucknow&apos;s Most Trusted Coaching Institute
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight mb-6"
            >
              Shape Your Future with<br className="hidden sm:block" /> Gravity Classes
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-gray-300 max-w-xl mb-8"
            >
              5000+ Students | 4500+ Selections | 10+ Years of Excellence
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#courses"
                className="bg-primary text-dark font-heading font-bold px-8 py-3.5 rounded-lg text-lg inline-flex items-center justify-center gap-2 hover:bg-primary-dark transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(169,207,61,0.4)]"
              >
                Explore Courses <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#gtse"
                className="border-2 border-white text-white font-heading font-semibold px-8 py-3.5 rounded-lg text-lg text-center hover:bg-white hover:text-dark transition-all"
              >
                Apply for Scholarship
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {STATS.map((stat) => (
                <motion.div key={stat.label} variants={staggerItem} className="text-center">
                  <div className="text-3xl md:text-4xl font-heading font-extrabold text-primary">
                    <CountUp end={parseInt(stat.value) || 0} suffix="+" />
                  </div>
                  <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Image Collage */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="hidden lg:grid grid-cols-2 gap-3"
          >
            {/* Featured topper card */}
            <div className="col-span-2 relative rounded-xl overflow-hidden aspect-[2/1] border-2 border-primary/30">
              <Image
                src={IMAGES.toppers.ojasSinghal}
                alt="Ojas Singhal - JEE Main 2026 Topper"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center gap-2 text-primary mb-1">
                  <Trophy className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Featured Topper</span>
                </div>
                <p className="text-white font-heading font-bold text-lg">Ojas Singhal</p>
                <p className="text-primary text-sm font-semibold">JEE Main 2026 · 99.973 %ile · Lucknow City Topper</p>
              </div>
            </div>

            {/* Result banners */}
            {[
              { src: IMAGES.toppers.jeeAdvanced2024, alt: "JEE Advanced 2024 Results" },
              { src: IMAGES.toppers.neet2024, alt: "NEET 2024 Selections" },
              { src: IMAGES.toppers.jeeMain2025, alt: "JEE Main 2025 Toppers" },
              { src: IMAGES.toppers.jee2023, alt: "JEE 2023 Coaching Results" },
            ].map((img) => (
              <div key={img.alt} className="relative rounded-lg overflow-hidden aspect-[4/3] border border-white/10 hover:border-primary/50 transition-colors">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 33vw, 25vw"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

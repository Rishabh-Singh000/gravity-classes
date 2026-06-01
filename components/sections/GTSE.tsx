"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { GTSE_DATA } from "@/lib/data";
import { fadeUp, slideInLeft } from "@/lib/animations";

export default function GTSE() {
  return (
    <section className="py-16 bg-bg-tint" id="gtse">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-block bg-primary/20 text-primary-dark text-sm font-semibold px-3 py-1 rounded-full mb-4">
              Scholarship
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-4">
              {GTSE_DATA.title}
            </h2>
            <p className="text-text-light text-lg mb-6">
              Win up to <strong className="text-primary-dark">100% Scholarship</strong> on JEE, NEET & Foundation Courses
            </p>
            <div className="space-y-3 mb-8">
              {[
                `Eligibility: Class ${GTSE_DATA.eligibility}`,
                `Duration: ${GTSE_DATA.duration}`,
                `Total Questions: ${GTSE_DATA.questions}`,
                `Every ${GTSE_DATA.frequency}`,
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-dark font-medium">{item}</span>
                </div>
              ))}
            </div>
            <a
              href={GTSE_DATA.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-dark font-heading font-bold px-8 py-3.5 rounded-lg text-lg hover:bg-primary-dark transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(169,207,61,0.4)] pulse-glow"
            >
              Register Now for GTSE <ExternalLink className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Right - Scholarship Box */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 mx-auto mb-5 bg-bg-tint rounded-full flex items-center justify-center"
            >
              <span className="text-4xl">🏆</span>
            </motion.div>
            <h3 className="font-heading font-bold text-xl text-dark mb-2">Up to 100% Scholarship</h3>
            <p className="text-text-light mb-6">
              Based on your GTSE performance, earn up to a full tuition waiver on any course.
            </p>
            <div className="bg-bg-tint rounded-lg p-4 text-left space-y-3">
              {GTSE_DATA.scholarshipTiers.map((tier) => (
                <div key={tier.label} className="flex justify-between text-sm">
                  <span className="text-text-light">{tier.label}</span>
                  <span className="font-bold text-primary-dark">{tier.value}</span>
                </div>
              ))}
            </div>
            <p className="text-text-light text-xs mt-4">
              Queries: <a href={`tel:${GTSE_DATA.phone}`} className="text-primary font-semibold">{GTSE_DATA.phone}</a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

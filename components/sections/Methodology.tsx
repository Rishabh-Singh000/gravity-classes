"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Monitor, HelpCircle, BarChart3, Users } from "lucide-react";

const tabs = [
  { id: "physics", label: "Physics" },
  { id: "chemistry", label: "Chemistry" },
  { id: "biology", label: "Biology" },
  { id: "mathematics", label: "Mathematics" },
];

const demoData: Record<string, { title1: string; title2: string }> = {
  physics: { title1: "Mechanics — Laws of Motion", title2: "Electrostatics — Coulomb's Law" },
  chemistry: { title1: "Organic Chemistry — Reaction Mechanisms", title2: "Physical Chemistry — Thermodynamics" },
  biology: { title1: "Human Physiology — Nervous System", title2: "Genetics — Mendelian Inheritance" },
  mathematics: { title1: "Calculus — Limits & Derivatives", title2: "Coordinate Geometry — Conic Sections" },
};

const methods = [
  { icon: Monitor, title: "Smart Classes", desc: "Digital interactive classrooms with visual learning aids" },
  { icon: HelpCircle, title: "Doubt Sessions", desc: "Dedicated doubt-clearing after every topic" },
  { icon: BarChart3, title: "Test Analysis", desc: "AI-powered performance analytics & ranking" },
  { icon: Users, title: "Mentorship", desc: "One-on-one academic mentoring & counseling" },
];

export default function Methodology() {
  const [activeTab, setActiveTab] = useState("physics");

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Teaching Methodology
          </h2>
        </div>

        {/* Method Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {methods.map((method, i) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-gray-50 rounded-xl p-6 text-center border border-gray-100"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <method.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-heading font-bold text-dark mb-2">{method.title}</h4>
              <p className="text-text-light text-sm">{method.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Subject Tabs */}
        <div className="flex justify-center gap-2 md:gap-6 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 text-[15px] font-heading font-semibold transition-all border-b-[3px] ${
                activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-text-light border-transparent hover:text-dark"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Demo Videos */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {[demoData[activeTab].title1, demoData[activeTab].title2].map((title) => (
              <div
                key={title}
                className="bg-gray-100 rounded-xl aspect-video flex items-center justify-center group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-dark-blue/80 to-dark/90 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-16 h-16 bg-primary rounded-full flex items-center justify-center"
                  >
                    <Play className="w-7 h-7 text-dark ml-1" fill="currentColor" />
                  </motion.div>
                </div>
                <span className="absolute bottom-3 left-4 text-white text-sm font-medium">{title}</span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

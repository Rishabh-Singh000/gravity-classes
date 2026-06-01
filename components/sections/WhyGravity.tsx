"use client";

import { motion } from "framer-motion";
import { Clock, Users, ClipboardCheck, Heart, Trophy, BarChart3 } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  clock: Clock,
  users: Users,
  clipboard: ClipboardCheck,
  heart: Heart,
  trophy: Trophy,
  "bar-chart": BarChart3,
};

const features = [
  { iconKey: "clock", title: "10+ Years Excellence", desc: "Over a decade of producing top JEE & NEET rankers from Lucknow.", stat: "10+" },
  { iconKey: "users", title: "Expert Faculty Team", desc: "100+ IITians, NITians, Doctors & PhD holders as dedicated educators.", stat: "100+" },
  { iconKey: "clipboard", title: "Comprehensive Test Series", desc: "Weekly, monthly & cumulative tests with All-India ranking.", stat: null },
  { iconKey: "heart", title: "Personal Mentorship", desc: "One-on-one mentoring and counseling for every student.", stat: null },
  { iconKey: "trophy", title: "Scholarship Opportunities", desc: "GTSE offers up to 100% scholarship for deserving students.", stat: "100%" },
  { iconKey: "bar-chart", title: "Proven Results", desc: "5000+ JEE & 4500+ NEET selections speak for themselves.", stat: "9500+" },
];

export default function WhyGravity() {
  return (
    <section className="py-16 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Why Choose Gravity?
          </h2>
          <p className="text-text-light mt-4 max-w-xl mx-auto">
            Proof-driven excellence that makes us the preferred choice for JEE & NEET aspirants
          </p>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature) => {
            const Icon = iconMap[feature.iconKey];
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.1)", borderTopColor: "var(--primary)" }}
                className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm transition-all"
                style={{ borderTop: "3px solid transparent" }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-heading font-bold text-dark">{feature.title}</h4>
                      {feature.stat && (
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{feature.stat}</span>
                      )}
                    </div>
                    <p className="text-text-light text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

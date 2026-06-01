"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "@/components/ui/CountUp";

const stats = [
  { label: "Years of Excellence", value: 10, suffix: "+" },
  { label: "JEE Selections", value: 5000, suffix: "+" },
  { label: "NEET Selections", value: 4500, suffix: "+" },
  { label: "Branches in Lucknow", value: 4, suffix: "" },
];

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-heading font-extrabold text-primary">
                {inView ? <CountUp end={stat.value} suffix={stat.suffix} /> : "0"}
              </div>
              <div className="text-gray-400 mt-2 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Stethoscope, BookOpen, School } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const goals = [
  { icon: GraduationCap, title: "IIT-JEE", subtitle: "Main + Advanced", color: "text-blue-600", bg: "bg-blue-50", id: "courses" },
  { icon: Stethoscope, title: "NEET-UG", subtitle: "Medical Entrance", color: "text-green-600", bg: "bg-green-50", id: "courses" },
  { icon: BookOpen, title: "Foundation", subtitle: "Class 8–10", color: "text-orange-600", bg: "bg-orange-50", id: "courses" },
  { icon: School, title: "Scholarship", subtitle: "GTSE Exam", color: "text-purple-600", bg: "bg-purple-50", id: "gtse" },
];

export default function ExamSelector() {
  const [active, setActive] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Choose Your Goal
          </h2>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {goals.map((goal, i) => (
            <motion.button
              key={goal.title}
              variants={staggerItem}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.1)" }}
              onClick={() => {
                setActive(goal.title);
                scrollTo(goal.id);
              }}
              className={`group p-6 md:p-8 rounded-xl border-2 transition-all text-center cursor-pointer ${
                active === goal.title
                  ? "border-primary bg-bg-tint"
                  : "border-gray-100 hover:border-primary hover:bg-bg-tint"
              }`}
            >
              <div
                className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center transition-colors ${
                  active === goal.title ? "bg-primary/20" : goal.bg
                } group-hover:bg-primary/20`}
              >
                <goal.icon className={`w-8 h-8 ${goal.color}`} />
              </div>
              <h3 className="font-heading font-bold text-dark text-base md:text-lg mb-1">{goal.title}</h3>
              <p className="text-text-light text-[13px]">{goal.subtitle}</p>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

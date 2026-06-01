"use client";

import { motion } from "framer-motion";
import { Clock, UserCheck, Target } from "lucide-react";
import { COURSES } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

const badgeColors: Record<string, string> = {
  "Most Popular": "bg-primary/20 text-primary-dark",
  "New Batch": "bg-blue-100 text-blue-700",
  "Top Rated": "bg-amber-100 text-amber-700",
};

export default function Courses() {
  return (
    <section className="py-16 bg-gray-50" id="courses">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Our Courses
          </h2>
          <p className="text-text-light mt-4 max-w-xl mx-auto">
            Comprehensive programs designed for every stage of your academic journey
          </p>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {COURSES.map((course) => (
            <motion.div
              key={course.name}
              variants={staggerItem}
              whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 transition-shadow relative overflow-hidden group"
            >
              {course.badge && (
                <span className={`absolute top-4 right-4 text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColors[course.badge] || "bg-gray-100 text-gray-600"}`}>
                  {course.badge}
                </span>
              )}
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-heading font-bold text-lg text-dark">{course.name}</h3>
              </div>
              <p className="text-text-light text-sm mb-4 leading-relaxed">{course.desc}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-text-light mb-4">
                <span className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-primary" />
                  {course.eligibility}
                </span>
                <span className="flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-primary" />
                  {course.target}
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-primary-dark bg-primary/10 px-2.5 py-1 rounded-full">
                  <Clock className="w-3 h-3" />
                  {course.duration}
                </span>
                <a href="#" className="text-primary font-semibold text-sm hover:text-primary-dark transition-colors">
                  Know More →
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

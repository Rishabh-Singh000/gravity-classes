"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Blog() {
  return (
    <section className="py-16 bg-white" id="blog">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Latest from Gravity
          </h2>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {BLOG_POSTS.map((post) => (
            <motion.article
              key={post.title}
              variants={staggerItem}
              whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group"
            >
              <div className="relative h-48 overflow-hidden">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-dark-blue/60 to-dark/80 flex items-center justify-center text-white/30 text-5xl font-heading font-bold">
                    GC
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-primary/20 text-primary-dark text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-text-light text-xs">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-dark mb-2 leading-snug group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-text-light text-sm mb-4">{post.excerpt}</p>
                <a
                  href={post.link || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold text-sm hover:text-primary-dark transition-colors inline-flex items-center gap-1"
                >
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

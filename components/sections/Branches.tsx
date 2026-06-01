"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { BRANCHES } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Branches() {
  return (
    <section className="py-16 bg-gray-50" id="branches">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark section-title">
            Find Us in Lucknow
          </h2>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10"
        >
          {BRANCHES.map((branch) => (
            <motion.div
              key={branch.name}
              variants={staggerItem}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
            >
              <div className="relative h-40 bg-gradient-to-br from-dark-blue/20 to-dark/10">
                {branch.image ? (
                  <Image src={branch.image} alt={branch.name} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <MapPin className="w-12 h-12 text-primary/30" />
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <h4 className="font-heading font-bold text-dark text-sm">{branch.name}</h4>
                </div>
                <p className="text-text-light text-xs mb-3 leading-relaxed">{branch.address}</p>
                <div className="flex items-center gap-1.5 text-xs text-dark font-semibold mb-3">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  {branch.phone}
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(branch.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-xs font-semibold hover:text-primary-dark transition-colors inline-flex items-center gap-1"
                >
                  Get Directions <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Google Maps */}
        <div className="rounded-xl overflow-hidden shadow-lg h-[350px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.2454327085716!2d80.94603831504283!3d26.85095598315617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd10c5a8a5dd%3A0x2b7b6c6c6c6c6c6c!2s9A%20Shahnajaf%20Road%2C%20Hazratganj%2C%20Lucknow!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Gravity Classes Hazratganj"
          />
        </div>
      </div>
    </section>
  );
}

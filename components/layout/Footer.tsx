"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { CONTACT, BRANCHES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Col 1: Logo + About */}
          <div className="lg:col-span-1">
            <a href="#" className="block mb-4">
              <img
                src={IMAGES.logo}
                alt="Gravity Classes"
                className="h-12 w-auto object-contain brightness-110"
              />
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Lucknow&apos;s most trusted IIT-JEE, NEET & Foundation coaching institute with 10+
              years of excellence.
            </p>
            <div className="flex gap-3">
              {[
                { href: CONTACT.social.facebook, label: "Facebook", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { href: CONTACT.social.youtube, label: "YouTube", path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
                { href: CONTACT.social.instagram, label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                { href: CONTACT.social.twitter, label: "Twitter/X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-dark transition-colors"
                  aria-label={s.label}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.path}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-primary mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {["Home", "About Us", "Our Results", "Contact Us", "Privacy Policy", "Terms & Conditions"].map((l) => (
                <li key={l}><a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3: Courses */}
          <div>
            <h4 className="font-heading font-semibold text-primary mb-4 text-sm uppercase tracking-wider">Our Courses</h4>
            <ul className="space-y-2.5">
              {["Medical – NEET & AIIMS", "IIT-JEE (Main + Advanced)", "School Integrated Program", "Pre-Foundation Coaching"].map((c) => (
                <li key={c}><a href="#courses" className="text-gray-400 hover:text-primary text-sm transition-colors">{c}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4: Branches */}
          <div>
            <h4 className="font-heading font-semibold text-primary mb-4 text-sm uppercase tracking-wider">Our Branches</h4>
            <ul className="space-y-2.5">
              {BRANCHES.map((b) => (
                <li key={b.name}><a href="#branches" className="text-gray-400 hover:text-primary text-sm transition-colors">{b.name}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div>
            <h4 className="font-heading font-semibold text-primary mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href={`tel:${CONTACT.phone}`} className="text-gray-400 hover:text-primary transition-colors">{CONTACT.phone}</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href={`mailto:${CONTACT.email}`} className="text-gray-400 hover:text-primary transition-colors">{CONTACT.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Gravity Classes | All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}

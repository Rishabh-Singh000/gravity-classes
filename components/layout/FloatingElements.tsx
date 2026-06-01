"use client";

import { useState, useEffect } from "react";
import { Phone, MessageCircle, ArrowUp, MessageSquareText } from "lucide-react";
import { CONTACT } from "@/lib/data";

export default function FloatingElements() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp Float */}
      <a
        href={`https://wa.me/91${CONTACT.phone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" fill="currentColor" />
        <span className="absolute right-[68px] bg-white text-dark px-3 py-1.5 rounded-lg text-[13px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none">
          Chat with us
        </span>
      </a>

      {/* Back to Top */}
      <button
        className={`back-to-top ${visible ? "visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 text-dark" strokeWidth={2.5} />
      </button>

      {/* Mobile Bottom Bar */}
      <div className="mobile-bottom-bar">
        <a href={`tel:${CONTACT.phone}`} className="flex flex-col items-center text-dark text-[11px] font-semibold gap-1">
          <Phone className="w-5 h-5 text-primary" />
          Call
        </a>
        <a
          href={`https://wa.me/91${CONTACT.phone}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center text-dark text-[11px] font-semibold gap-1"
        >
          <MessageCircle className="w-5 h-5 text-green-500" fill="currentColor" />
          WhatsApp
        </a>
        <a href="#contact" className="flex flex-col items-center text-dark text-[11px] font-semibold gap-1 bg-primary px-5 py-1.5 rounded-lg">
          <MessageSquareText className="w-5 h-5 text-dark" />
          Enquire
        </a>
      </div>
    </>
  );
}

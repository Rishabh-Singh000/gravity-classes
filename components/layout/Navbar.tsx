"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { NAV_LINKS } from "@/lib/data";

const SECTION_IDS = ["about", "courses", "results", "gtse", "blog", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section detection via IntersectionObserver + scroll fallback
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollCheck = () => {
      if (window.scrollY < 300) setActiveSection("home");
    };
    window.addEventListener("scroll", onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "#") return activeSection === "home";
    return activeSection === href.slice(1);
  };

  const handleNavClick = (href: string) => {
    setActiveSection(href === "#" ? "home" : href.slice(1));
    setMobileOpen(false);
    setDropdownOpen(null);
  };

  const handleDropdownEnter = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setDropdownOpen(label);
  };

  const handleDropdownLeave = () => {
    dropdownTimer.current = setTimeout(() => setDropdownOpen(null), 150);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "navbar-blur shadow-[0_2px_24px_rgba(0,0,0,0.06)]"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 md:h-[68px]">
          {/* Logo */}
          <a
            href="#"
            onClick={() => handleNavClick("#")}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <img
              src={IMAGES.logo}
              alt="Gravity Classes"
              className="h-10 md:h-12 w-auto object-contain"
            />
            <div className="leading-tight hidden sm:block">
              <p className="text-[10px] md:text-[11px] text-text-light -mt-0.5">
                IIT-JEE | NEET | Foundation Coaching — Lucknow
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);

              return link.dropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(link.label)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <motion.a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    whileHover={{ y: -1 }}
                    className={`relative px-3 py-2 text-[14px] font-medium rounded transition-colors duration-200 flex items-center gap-1 whitespace-nowrap ${
                      active ? "text-primary" : "text-dark hover:text-primary"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="w-3 h-3" />
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-2 right-2 h-[2.5px] bg-primary rounded-full"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                  </motion.a>
                  <AnimatePresence>
                    {dropdownOpen === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        onMouseEnter={() => handleDropdownEnter(link.label)}
                        onMouseLeave={handleDropdownLeave}
                        className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl min-w-[240px] py-2"
                      >
                        {link.dropdown.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavClick(item.href);
                              document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="block px-4 py-2.5 text-[14px] text-dark hover:bg-bg-tint hover:text-primary transition-colors whitespace-nowrap"
                          >
                            {item.label}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                    if (link.href !== "#") {
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    } else {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  whileHover={{ y: -1 }}
                  className={`relative px-3 py-2 text-[14px] font-medium rounded transition-colors duration-200 whitespace-nowrap ${
                    active ? "text-primary" : "text-dark hover:text-primary"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-2 right-2 h-[2.5px] bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="hidden md:inline-flex items-center bg-primary text-dark font-bold px-5 py-2.5 rounded-lg text-[14px] leading-none whitespace-nowrap transition-shadow duration-300 hover:shadow-[0_6px_24px_rgba(169,207,61,0.45)] font-heading"
            >
              Enquire Now
            </motion.a>
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6 text-dark" />
              ) : (
                <Menu className="w-6 h-6 text-dark" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pb-4 space-y-1">
                {NAV_LINKS.map((link) =>
                  link.dropdown ? (
                    <div key={link.label}>
                      <p className="px-3 py-2.5 text-[14px] font-medium text-primary">
                        {link.label} ▼
                      </p>
                      {link.dropdown.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.href);
                            document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="block pl-8 py-2 text-[13px] text-text-light hover:bg-bg-tint rounded"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                        if (link.href !== "#") {
                          document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                        } else {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                      className="block px-3 py-2.5 text-[14px] font-medium text-dark hover:bg-bg-tint rounded"
                    >
                      {link.label}
                    </a>
                  )
                )}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#contact");
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block px-3 py-2.5 text-[14px] font-bold text-white bg-primary rounded text-center mt-2"
                >
                  Enquire Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

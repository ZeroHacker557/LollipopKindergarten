"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";
import { Globe } from "lucide-react";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.about, href: "#about" },
    { name: t.gallery, href: "#gallery" },
    { name: t.pricing, href: "#pricing" },
    { name: t.contact, href: "#contact" },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "uz" ? "ru" : "uz");
  };

  // Menu item variants for staggered animation
  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        when: "afterChildren",
      },
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/95 backdrop-blur-md shadow-lg shadow-pink-100/50"
        : "bg-transparent"
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Image
              src="/logo.png"
              alt="Lollipop Logo"
              width={160}
              height={160}
              className="w-auto h-24 object-contain hover:scale-105 transition-transform duration-300"
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-sm font-semibold text-gray-600 transition-colors duration-200 hover:text-pink-500 rounded-lg hover:bg-pink-50"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side: Language Switcher & CTA */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/50 hover:bg-white text-gray-700 font-bold text-sm transition-all border border-gray-200 hover:border-pink-300"
              aria-label="Switch Language"
            >
              <Globe className="w-4 h-4 text-pink-500" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* CTA Button */}
            <a
              href="#queue"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-pink-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-pink-200 transition-all duration-300 hover:shadow-xl hover:shadow-pink-300 hover:scale-105 hover:from-pink-500 hover:to-lavender-500"
            >
              {t.bookTour}
            </a>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Mobile Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-white/50 text-gray-700 font-bold text-xs border border-gray-200"
            >
              <Globe className="w-3.5 h-3.5 text-pink-500" />
              {language.toUpperCase()}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl bg-pink-50 text-pink-500 focus:outline-none"
              aria-label="Menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="h-0.5 w-6 bg-current transition-all"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="h-0.5 w-6 bg-current transition-all"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="h-0.5 w-6 bg-current transition-all"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="md:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-pink-100 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col gap-2">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  variants={itemVariants}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-2xl px-4 py-4 text-lg font-bold text-gray-700 transition-colors hover:bg-pink-50 hover:text-pink-600"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                variants={itemVariants}
                href="#queue"
                onClick={() => setIsOpen(false)}
                className="block rounded-2xl bg-gradient-to-r from-pink-400 to-pink-500 px-4 py-5 text-center text-lg font-bold text-white mt-4 shadow-lg shadow-pink-200"
              >
                {t.bookTour}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

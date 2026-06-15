import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { cn } from "../lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-40 px-6 md:px-12 py-6 flex justify-between items-center transition-colors duration-500",
          scrolled ? "bg-obsidian/80 backdrop-blur-md" : "bg-transparent"
        )}
      >
        <div className="flex flex-col uppercase tracking-[0.2em] font-sans text-xs shrink-0 cursor-pointer magnetic">
          <span className="font-medium text-cream">Aesthetic</span>
          <span className="text-cream/60">Skin Clinic</span>
        </div>

        <div className="hidden md:flex gap-12 text-xs uppercase tracking-widest text-cream/70">
          <a href="#philosophy" className="hover:text-cream transition-colors magnetic">Philosophy</a>
          <a href="#treatments" className="hover:text-cream transition-colors magnetic">Treatments</a>
          <a href="#portfolio" className="hover:text-cream transition-colors magnetic">Portfolio</a>
        </div>

        <div className="flex items-center gap-6">
          <MagneticButton className="hidden md:block">
            Book Consultation
          </MagneticButton>
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-cream hover:opacity-70 transition-opacity"
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-lg flex flex-col justify-center items-center"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-6 text-cream hover:opacity-70 transition-opacity p-2"
            >
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 text-center text-cream">
              {['Philosophy', 'Treatments', 'Portfolio', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-4xl hover:text-gold transition-colors"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

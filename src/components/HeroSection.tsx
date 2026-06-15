import React from "react";
import { motion } from "framer-motion";
import { ThreeCanvas } from "./ThreeCanvas";

export function HeroSection() {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
      <ThreeCanvas />

      <div className="z-10 text-center px-6 pointer-events-none drop-shadow-sm">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="uppercase tracking-[0.3em] text-[10px] md:text-xs text-cream/70 mb-8 font-sans"
        >
          Aesthetic Skin Clinic
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream tracking-tight leading-tight max-w-4xl mx-auto"
        >
          The Art of Refinement. <br />
          <span className="italic text-gold">The Science of Self.</span>
        </motion.h1>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden md:flex"
      >
        <span className="uppercase tracking-widest text-[9px] text-cream/50 font-sans writing-vertical-rl">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-cream/20 overflow-hidden relative">
          <motion.div
            className="w-full h-1/2 bg-cream absolute top-0"
            animate={{
              y: ["-100%", "200%"],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "circInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PortfolioDiscretion() {
  const [isAfter, setIsAfter] = useState(true);

  return (
    <section id="portfolio" className="relative w-full bg-obsidian text-cream py-32 md:py-48 flex flex-col items-center">
      <div className="w-full max-w-6xl px-6 mb-16 md:mb-32 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <span className="uppercase tracking-[0.2em] text-gold text-xs font-sans mb-6 block">The Portfolio of Discretion</span>
          <h2 className="font-serif text-4xl md:text-6xl leading-tight">Nuance & <br/> Refinement</h2>
        </div>
        <p className="font-sans text-sm text-cream/50 max-w-sm">
          True artistry is imperceptible. Our transformations emphasize the preservation of identity, enhancing structure while respecting the foundational anatomy.
        </p>
      </div>

      <div className="w-full max-w-5xl px-6">
        <div className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden group cursor-ew-resize"
             onMouseEnter={() => setIsAfter(true)}
             onMouseLeave={() => setIsAfter(false)}
             onMouseMove={(e) => {
               const rect = e.currentTarget.getBoundingClientRect();
               const isRight = e.clientX > rect.left + rect.width / 2;
               setIsAfter(isRight);
             }}
        >
          {/* Base Image (Before) */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=1600&auto=format&fit=crop" 
              alt="Before Transformation" 
              className="w-full h-full object-cover grayscale opacity-50"
            />
            <div className="absolute top-8 left-8 uppercase tracking-widest text-[10px] font-sans bg-obsidian/80 px-4 py-2 border border-cream/10 backdrop-blur-sm">Before</div>
          </div>

          {/* Overlay Image (After) */}
          <motion.div 
            className="absolute inset-0 overflow-hidden"
            initial={false}
            animate={{ width: isAfter ? "100%" : "0%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src="https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=1600&auto=format&fit=crop" 
              alt="After Transformation" 
              className="absolute top-0 left-0 w-auto min-w-full h-full object-cover"
            />
            {/* Soft Glassmorphic Edge */}
            <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-r from-transparent to-white/10 backdrop-blur-[2px] translate-x-1/2" />
            <div className="absolute top-8 left-8 uppercase tracking-widest text-[10px] font-sans bg-gold text-obsidian px-4 py-2 border border-gold/50">After</div>
          </motion.div>

          {/* Interactive Hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-obsidian/80 backdrop-blur-md px-6 py-3 rounded-full border border-cream/10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <ArrowLeft size={14} className="text-cream/50" />
            <span className="uppercase text-[9px] tracking-[0.2em] font-sans">Hover to Reveal</span>
            <ArrowRight size={14} className="text-cream/50" />
          </div>
        </div>

        <div className="mt-12 flex justify-between items-center border-t border-cream/10 pt-8">
          <div>
            <h4 className="font-serif text-2xl text-cream mb-2">Deep Plane Facelift & Neck Contouring</h4>
            <span className="font-sans text-xs uppercase tracking-widest text-cream/40">Case Study 024</span>
          </div>
          <button className="uppercase text-[10px] tracking-widest text-gold hover:text-cream transition-colors magnetic hidden md:block">
            View Full Archives
          </button>
        </div>
      </div>
    </section>
  );
}

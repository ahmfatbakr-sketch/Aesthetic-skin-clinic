import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const treatments = [
  {
    category: "Surgical Mastery",
    title: "Facial Artistry & Contouring",
    description: "Deep Plane Facelifts, Rhinoplasty, and comprehensive structural rejuvenation tailored to preserve and elevate your natural architecture.",
    img: "https://images.unsplash.com/photo-1614859324967-bdf31ecdefdd?q=80&w=1600&auto=format&fit=crop"
  },
  {
    category: "Non-Surgical",
    title: "Advanced Energy & Injectables",
    description: "Neuromodulators, dermal fillers, and leading-edge laser resurfacing to refine texture and restore youthful volume without downtime.",
    img: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1600&auto=format&fit=crop"
  },
  {
    category: "Regenerative",
    title: "Skin Longevity & Aesthetics",
    description: "Cellular treatments, PRP, and custom-formulated medical grade regimens designed to biologically reverse aging at the cellular level.",
    img: "https://images.unsplash.com/photo-1531686264889-56fdcabd163f?q=80&w=1600&auto=format&fit=crop"
  }
];

export function TheSculptingStudio() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section id="treatments" className="relative w-full bg-obsidian text-cream">
      <div className="w-full flex flex-col md:flex-row">
        
        {/* Left fixed or sticky side */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen md:sticky top-0 overflow-hidden relative">
          <motion.img
            style={{ y }}
            src="https://images.unsplash.com/photo-1518608828236-4bc2b6aa64b8?q=80&w=1600&auto=format&fit=crop"
            alt="Clinic Interior"
            className="w-full h-[150%] object-cover opacity-60 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-obsidian to-transparent p-12 md:p-24 flex flex-col justify-end">
            <span className="uppercase tracking-[0.2em] text-gold text-xs font-sans mb-4">The Sculpting Studio</span>
            <h2 className="font-serif text-4xl md:text-6xl max-w-sm leading-tight">Mastery of Form & Proportion</h2>
          </div>
        </div>

        {/* Right scrolling side */}
        <div className="w-full md:w-1/2 flex flex-col pt-12 md:pt-32 pb-32">
          {treatments.map((item, index) => (
            <div key={index} className="px-8 md:px-24 py-16 md:py-32 border-b border-cream/10 last:border-b-0 group">
              <span className="uppercase tracking-widest text-[10px] text-cream/40 font-sans block mb-6">{item.category}</span>
              <h3 className="font-serif text-3xl md:text-5xl mb-6 group-hover:text-gold transition-colors duration-500">{item.title}</h3>
              <p className="font-sans text-sm text-cream/60 leading-relaxed max-w-md mb-8">{item.description}</p>
              
              <div className="overflow-hidden w-full h-[300px] mb-8 relative group cursor-pointer magnetic">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>

              <button className="flex items-center gap-4 text-xs uppercase tracking-widest text-gold hover:text-cream transition-colors magnetic">
                <span>Explore Disciplines</span>
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

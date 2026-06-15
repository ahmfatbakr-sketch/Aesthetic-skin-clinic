import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Array } from "three"; // dummy import to just keep it React

const zones = [
  { id: "face", label: "Face & Symmetry", y: "20%" },
  { id: "neck", label: "Neck & Jawline", y: "45%" },
  { id: "body", label: "Body Architecture", y: "75%" },
];

const insights = {
  face: {
    title: "Facial Architecture",
    desc: "Restoring the diamond of youth through multi-layer structural support, volume replacement, and tissue redraping."
  },
  neck: {
    title: "Cervicofacial Definition",
    desc: "Platysmaplasty and advanced energy modalities to sculpt a crisp, definitive jawline and smooth neck contour."
  },
  body: {
    title: "Contour & Proportion",
    desc: "High-definition liposculpture and skin tightening to reveal the natural musculature and elegant curves of the form."
  }
};

export function InteractiveConsult() {
  const [activeZone, setActiveZone] = useState<"face" | "neck" | "body" | null>(null);

  return (
    <section id="philosophy" className="relative w-full min-h-screen bg-obsidian text-cream py-32 flex flex-col items-center overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-cream/20" />
      
      <div className="text-center px-6 mb-24 z-10 w-full max-w-4xl">
        <span className="uppercase tracking-[0.2em] text-cream/50 text-xs font-sans mb-6 block">The Mirror Room</span>
        <h2 className="font-serif text-4xl md:text-6xl leading-tight text-cream">Digital Consultation & <br/> Architectural Assessment</h2>
      </div>

      <div className="relative w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32 px-6">
        
        {/* Abstract "Silhouette" Representation */}
        <div className="relative w-full max-w-md aspect-[3/4] bg-cream/5 rounded-[200px] border border-cream/10 flex items-center justify-center overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1600&auto=format&fit=crop" 
            alt="Minimalist Silhouette"
            className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-40 grayscale"
          />
          
          {/* Interactive Nodes */}
          {zones.map((zone) => (
            <motion.button
              key={zone.id}
              className={`absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full border border-obsidian bg-cream z-20 transition-all duration-300 magnetic hover:scale-110 ${activeZone === zone.id ? "bg-gold border-gold text-cream" : "text-obsidian"}`}
              style={{ top: zone.y }}
              onClick={() => setActiveZone(zone.id as any)}
            >
              <Plus size={16} className={`transition-transform duration-500 ${activeZone === zone.id ? "rotate-45" : ""}`} />
            </motion.button>
          ))}

          {/* Scanning Line Effect */}
          <motion.div 
            className="absolute left-0 right-0 h-[1px] bg-gold/50 z-10"
            animate={{ top: ["10%", "90%", "10%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Dynamic Insight Panel */}
        <div className="w-full max-w-md h-64 md:h-auto min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {activeZone ? (
              <motion.div
                key={activeZone}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="uppercase tracking-[0.2em] text-gold text-[10px] font-sans mb-4 block">Target Analysis</span>
                <h3 className="font-serif text-3xl md:text-5xl mb-6">{insights[activeZone].title}</h3>
                <p className="font-sans text-cream/70 leading-relaxed mb-8">{insights[activeZone].desc}</p>
                <button className="uppercase text-[10px] tracking-widest border-b border-cream pb-1 hover:text-gold hover:border-gold transition-colors magnetic inline-block">
                  View Medical Overview
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-cream/40 uppercase tracking-widest text-xs font-sans text-center md:text-left"
              >
                Select a zone on the silhouette <br/> to reveal clinical insights.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { MagneticButton } from "./MagneticButton";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-obsidian text-cream pt-32 pb-12 px-6 md:px-12 border-t border-cream/10">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between mb-32 gap-16">
        
        <div className="flex flex-col">
          <span className="uppercase tracking-[0.2em] font-sans text-xs text-cream/50 mb-12 block hidden md:block">Connect</span>
          <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-none hover:text-gold transition-colors duration-500 italic magnetic origin-left">
            <a href="mailto:consult@aestheticskin.com">Initiate <br/> a Dialogue</a>
          </h2>
          <MagneticButton className="self-start mt-8">
            <span className="flex items-center gap-2">Book a Private Consultation <ArrowUpRight size={14}/></span>
          </MagneticButton>
        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-32">
          <div className="flex flex-col gap-6">
            <span className="uppercase tracking-[0.2em] font-sans text-[10px] text-cream/40 mb-4 block">The Clinic</span>
            <div className="font-sans text-xs text-cream/80 leading-relaxed uppercase tracking-widest flex flex-col gap-2">
              <a href="#" className="hover:text-gold transition-colors magnetic origin-left">Philosophy</a>
              <a href="#" className="hover:text-gold transition-colors magnetic origin-left">Treatments</a>
              <a href="#" className="hover:text-gold transition-colors magnetic origin-left">Journal</a>
              <a href="#" className="hover:text-gold transition-colors magnetic origin-left">Contact</a>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <span className="uppercase tracking-[0.2em] font-sans text-[10px] text-cream/40 mb-4 block">Legal</span>
            <div className="font-sans text-xs text-cream/80 leading-relaxed uppercase tracking-widest flex flex-col gap-2">
              <a href="#" className="hover:text-gold transition-colors magnetic origin-left">Discretion Policy</a>
              <a href="#" className="hover:text-gold transition-colors magnetic origin-left">Terms of Service</a>
              <a href="#" className="hover:text-gold transition-colors magnetic origin-left">Privacy</a>
            </div>
          </div>
        </div>

      </div>

      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-cream/10 text-[9px] uppercase tracking-[0.2em] font-sans text-cream/30">
        <p>&copy; {new Date().getFullYear()} Aesthetic Skin Clinic. All Rights Reserved.</p>
        <p className="mt-4 md:mt-0">Designed in Absolute Secrecy.</p>
      </div>
    </footer>
  );
}

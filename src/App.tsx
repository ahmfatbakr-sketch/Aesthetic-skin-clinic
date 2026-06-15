import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { TheSculptingStudio } from "./components/TheSculptingStudio";
import { InteractiveConsult } from "./components/InteractiveConsult";
import { PortfolioDiscretion } from "./components/PortfolioDiscretion";
import { CustomCursor } from "./components/CustomCursor";
import { SmoothScroll } from "./components/SmoothScroll";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <SmoothScroll>
        <main className="bg-obsidian w-full min-h-screen selection:bg-gold selection:text-obsidian">
          <HeroSection />
          <TheSculptingStudio />
          <InteractiveConsult />
          <PortfolioDiscretion />
          <Footer />
        </main>
      </SmoothScroll>
    </>
  );
}

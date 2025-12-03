import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GameCarousel from "@/components/GameCarousel";
import CreatorSection from "@/components/CreatorSection";
import FeaturesSection from "@/components/FeaturesSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        <GameCarousel />
        <CreatorSection />
        <FeaturesSection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}

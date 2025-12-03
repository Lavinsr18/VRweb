import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GameCarousel from "@/components/GameCarousel";
import CreatorSection from "@/components/CreatorSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <GameCarousel />
        <CreatorSection />
        
        {/* Extra Features / FAQ Section Mockup to fill space if needed */}
        <section className="py-20 bg-black/20">
          <div className="container mx-auto px-6 text-center">
             <h2 className="text-3xl font-display font-bold mb-12">Why Choose HoloGaze?</h2>
             <div className="grid md:grid-cols-3 gap-8">
                <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors">
                   <h3 className="text-xl font-bold mb-4 text-primary">Immersive Display</h3>
                   <p className="text-gray-400">High-resolution OLED screens provide sharp and clear visuals for maximum immersion.</p>
                </div>
                <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-secondary/30 transition-colors">
                   <h3 className="text-xl font-bold mb-4 text-secondary">Inside-out Tracking</h3>
                   <p className="text-gray-400">Built-in sensors track your movement with sub-millimeter precision without external cameras.</p>
                </div>
                <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-pink-500/30 transition-colors">
                   <h3 className="text-xl font-bold mb-4 text-pink-500">120Hz Refresh Rate</h3>
                   <p className="text-gray-400">Experience butter-smooth motion that reduces motion sickness and enhances realism.</p>
                </div>
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

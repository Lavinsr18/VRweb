import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRef, useState } from "react";

import game1 from "@assets/generated_images/fantasy_vr_game_cover.png";
import game2 from "@assets/generated_images/sci-fi_vr_game_cover.png";
import game3 from "@assets/generated_images/boxing_vr_game_cover.png";
import game4 from "@assets/generated_images/military_vr_game_cover.png";

const games = [
  { id: 1, title: "Horizon: Call of the Mountain", image: game1, genre: "Adventure" },
  { id: 2, title: "Half-Life: Alyx", image: game2, genre: "Sci-Fi Horror" },
  { id: 3, title: "Fight Night Champion", image: game3, genre: "Sports" },
  { id: 4, title: "Call of Duty: VR", image: game4, genre: "Action" },
];

export default function GameCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Top Games</h2>
            <div className="inline-block bg-gradient-to-r from-secondary/20 to-primary/20 border border-white/10 rounded-full px-4 py-2">
              <p className="text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary">
                Buy 2 games, get 1 free + 50% discount
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => scroll('left')}
              className="rounded-full border-white/10 hover:bg-white/10 hover:border-primary/50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => scroll('right')}
              className="rounded-full border-white/10 hover:bg-white/10 hover:border-primary/50 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto pb-12 no-scrollbar snap-x snap-mandatory"
        >
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              className="min-w-[280px] md:min-w-[320px] snap-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="group relative rounded-2xl overflow-hidden bg-card border border-white/5 shadow-lg transition-all hover:shadow-[0_0_30px_-5px_var(--color-primary)] hover:border-primary/50">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img 
                    src={game.image} 
                    alt={game.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />
                  
                  {/* Corner Cutout Effect (CSS Clip Path Visualization) */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />

                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <p className="text-primary text-sm font-bold mb-1 uppercase tracking-wider">{game.genre}</p>
                    <h3 className="text-xl font-display font-bold text-white leading-tight mb-2 group-hover:text-primary transition-colors">{game.title}</h3>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-yellow-500 text-yellow-500" />)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

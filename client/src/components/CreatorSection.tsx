import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Twitter, Heart, Repeat } from "lucide-react";
import creatorImage from "@assets/generated_images/female_gaming_creator_portrait.png";

export default function CreatorSection() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Lavinsh Rathore, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-pink-500">
              Gaming Creator
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-lg">
            A virtual headset creator is an individual or company that specializes in designing and manufacturing virtual reality headsets, also known as VR headsets. Join the community and experience the future of gaming with Jane.
          </p>
          
          <div className="flex items-center gap-8 mb-10">
            <Button className="bg-secondary hover:bg-secondary/80 text-white rounded-full px-8 h-12">
              Read my blog <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-700 border-2 border-background overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="font-bold text-white">+258K Views</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Image Composition */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Hexagon/Geometric Frame */}
          <div className="relative z-10">
             <div className="relative w-full max-w-md mx-auto aspect-square">
               {/* Glowing Border */}
               <div className="absolute inset-0 border-2 border-secondary rounded-[3rem] transform rotate-3 shadow-[0_0_50px_-10px_var(--color-secondary)] bg-secondary/5" />
               <div className="absolute inset-0 border border-primary/30 rounded-[3rem] transform -rotate-3" />
               
               {/* Main Image */}
               <div className="absolute inset-4 rounded-[2.5rem] overflow-hidden bg-black">
                 <img src={creatorImage} alt="Jane Wilson" className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700" />
                 
                 {/* Overlay Light Leak */}
                 <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-pink-500/20 to-transparent pointer-events-none" />
               </div>
             </div>
          </div>

          {/* Floating Tweet Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            animate={{ y: [0, -10, 0] }}
            className="absolute -bottom-10 -left-10 z-20 bg-white text-black p-6 rounded-xl shadow-2xl max-w-xs hidden md:block"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img src={creatorImage} alt="Jane" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-bold text-sm">Jane Wilson</p>
                <p className="text-gray-500 text-xs">@jwilson</p>
              </div>
              <Twitter className="w-4 h-4 text-blue-400 ml-auto" />
            </div>
            <p className="text-sm mb-4 leading-snug">
              Virtual headsets of the future is live! Can't believe how immersive the new HoloGaze tech is. 🤯 #VR #Future
            </p>
            <div className="flex gap-4 text-gray-500 text-xs">
              <span className="flex items-center gap-1"><Repeat className="w-3 h-3" /> 24.5k</span>
              <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-red-500 fill-red-500" /> 104.2k</span>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

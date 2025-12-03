import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, PlayCircle, Layers, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/vr_headset_user_profile.png";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px]" />
        
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-primary tracking-widest text-sm font-bold uppercase mb-4 block"
          >
            Virtual Headsets
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400">
            Experience a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              new dimension
            </span> <br />
            of reality
          </h1>
          
          <p className="text-gray-400 text-lg mb-8 max-w-md leading-relaxed">
            Step into the future with our virtual headset, come to life right before your eyes. Immerse yourself in worlds beyond imagination.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="bg-primary text-background hover:bg-cyan-400 font-bold rounded-full px-8 h-14 text-base shadow-[0_0_30px_-10px_var(--color-primary)] transition-all hover:scale-105"
            >
              Visit Store <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 h-14 text-base backdrop-blur-sm"
            >
              <PlayCircle className="mr-2 w-5 h-5" /> Explore
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-gray-500">
            <div className="flex -space-x-4">
              {[1,2,3,4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-gray-800 border-2 border-background" />
              ))}
            </div>
            <p className="text-sm font-medium"><span className="text-white font-bold">12k+</span> Happy Customers</p>
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div 
          style={{ y: y1 }}
          className="relative"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative z-10"
          >
            <img 
              src={heroImage} 
              alt="VR Experience" 
              className="w-full max-w-[600px] mx-auto drop-shadow-2xl mask-gradient-b"
              style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            />
          </motion.div>

          {/* Floating UI Cards */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-20 -left-10 z-20 bg-black/40 backdrop-blur-md border border-primary/30 p-4 rounded-xl shadow-[0_0_20px_rgba(0,255,255,0.2)]"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg text-primary">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Library</p>
                <p className="text-sm font-bold text-white">+100 Games</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-40 -right-4 z-20 bg-black/40 backdrop-blur-md border border-secondary/30 p-4 rounded-xl shadow-[0_0_20px_rgba(180,58,255,0.2)]"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Performance</p>
                <p className="text-sm font-bold text-white">Ultra Reality</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
             animate={{ x: [0, 10, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-1/3 right-10 z-0"
          >
             <Globe className="w-64 h-64 text-primary/5 opacity-20 animate-pulse" />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

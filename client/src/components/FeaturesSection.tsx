import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import icon1 from "@assets/generated_images/3d_vr_headset_display_icon.png";
import icon2 from "@assets/generated_images/3d_vr_motion_tracking_icon.png";
import icon3 from "@assets/generated_images/3d_vr_refresh_rate_icon.png";

const features = [
  {
    id: 1,
    title: "Immersive Display",
    description: "High-resolution OLED screens provide sharp and clear visuals for maximum immersion. Experience true blacks and vibrant colors that make virtual worlds feel real.",
    icon: icon1,
    color: "text-primary",
    border: "group-hover:border-primary/50"
  },
  {
    id: 2,
    title: "Inside-out Tracking",
    description: "Built-in sensors track your movement with sub-millimeter precision without external cameras. Move freely with 6DoF tracking that captures every subtle motion.",
    icon: icon2,
    color: "text-secondary",
    border: "group-hover:border-secondary/50"
  },
  {
    id: 3,
    title: "120Hz Refresh Rate",
    description: "Experience butter-smooth motion that reduces motion sickness and enhances realism. Fast-paced action remains crisp and fluid, keeping you in the flow.",
    icon: icon3,
    color: "text-green-400",
    border: "group-hover:border-green-400/50"
  }
];

export default function FeaturesSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={targetRef} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Why Choose HoloGaze?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">We push the boundaries of what's possible in virtual reality hardware.</p>
        </motion.div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <FeatureRow key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureRow({ feature, index }: { feature: any, index: number }) {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}
    >
      {/* Image Side */}
      <div className="flex-1 w-full">
        <div className={`relative group p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-500 ${feature.border}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
          <motion.img 
            src={feature.icon} 
            alt={feature.title}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full max-w-xs mx-auto drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          />
        </div>
      </div>

      {/* Text Side */}
      <div className="flex-1 text-center md:text-left">
        <h3 className={`text-3xl md:text-5xl font-display font-bold mb-6 ${feature.color}`}>
          {feature.title}
        </h3>
        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          {feature.description}
        </p>
        <motion.div 
          whileHover={{ x: 10 }}
          className={`inline-flex items-center gap-2 font-bold cursor-pointer ${feature.color}`}
        >
          Learn more <span className="text-xl">→</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

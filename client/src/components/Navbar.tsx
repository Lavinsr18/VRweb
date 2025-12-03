import { motion } from "framer-motion";
import { Search, ShoppingBag, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-background/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center gap-12">
        <a href="#" className="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          HoloGaze.
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {["Home", "Catalog", "Contact", "Features"].map((item) => (
            <a key={item} href="#" className="hover:text-primary transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-white/5 rounded-full px-4 py-2 border border-white/10 focus-within:border-primary/50 transition-colors">
          <input 
            type="text" 
            placeholder="Search games & products..." 
            className="bg-transparent border-none outline-none text-sm text-white placeholder:text-gray-500 w-48"
          />
          <Search className="w-4 h-4 text-gray-400" />
        </div>
        
        <Button size="icon" variant="ghost" className="text-white hover:text-primary hover:bg-white/5 rounded-full">
          <ShoppingBag className="w-5 h-5" />
        </Button>

        <Button 
          size="icon" 
          variant="ghost" 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu className="w-6 h-6" />
        </Button>
      </div>
    </motion.nav>
  );
}

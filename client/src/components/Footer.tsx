import { Facebook, Twitter, Instagram, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-20 pb-10 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 block">
              HoloGaze.
            </a>
            <div className="flex gap-4 text-gray-400">
              <Twitter className="w-5 h-5 hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-primary cursor-pointer transition-colors" />
              <Github className="w-5 h-5 hover:text-primary cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 hover:text-primary cursor-pointer transition-colors" />
            </div>
            <p className="mt-6 text-gray-500 text-sm">(+994) 199-28-786</p>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold mb-6">Menu</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Catalog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Login</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sign Up</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Products</a></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h4 className="font-bold mb-6">Subscribe Our News Letter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Sure, please provide your email address to subscribe to newsletter
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your mail..." 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-primary/50 w-full"
              />
              <Button className="bg-primary text-background hover:bg-cyan-400 font-bold">
                Subscribe
              </Button>
            </div>
          </div>
          
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-sm">
          <p>&copy; 2025 HoloGaze VR. All rights reserved. | Design & Developed By Mr. Lavinsh Rathore</p>
        </div>
      </div>
    </footer>
  );
}

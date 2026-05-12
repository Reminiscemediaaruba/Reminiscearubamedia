import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-white relative overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan/10 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-display font-bold text-4xl tracking-tighter">
                R<span className="text-cyan">/</span>M
              </span>
            </Link>
            <p className="text-white/60 max-w-sm font-sans font-light leading-relaxed mb-8">
              We create visuals that people remember. A creative production studio blending storytelling with high-end cinematic execution.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-cyan hover:text-black transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-cyan hover:text-black transition-colors duration-300">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-cyan hover:text-black transition-colors duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="font-sans font-medium uppercase tracking-widest text-xs mb-6 text-white/40">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="group flex items-center space-x-2 text-white/80 hover:text-cyan transition-colors"
                  >
                    <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300"><ArrowRight size={14} /></span>
                    <span className="font-serif italic">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-sans font-medium uppercase tracking-widest text-xs mb-6 text-white/40">Contact</h4>
            <ul className="space-y-4 text-white/80 font-sans font-light">
              <li>
                <a href="mailto:hello@reminiscemedia.com" className="hover:text-cyan transition-colors">hello@reminiscemedia.com</a>
              </li>
              <li>
                <p>123 Creative Studio Way<br/>Los Angeles, CA 90028</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between font-sans text-xs uppercase tracking-widest text-white/40">
          <p>&copy; {new Date().getFullYear()} Reminisce Media. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

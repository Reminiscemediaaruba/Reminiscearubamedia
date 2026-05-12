import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none",
        scrolled ? "py-4" : "py-8"
      )}
    >
      <div className="container mx-auto px-6 pointer-events-auto">
        <div
          className={cn(
            "flex items-center justify-between px-6 py-4 rounded-full transition-all duration-500",
            scrolled ? "glass-card bg-black/40" : "bg-transparent"
          )}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <span className="font-display font-bold text-2xl tracking-tighter text-white group-hover:text-cyan transition-colors duration-300">
                R<span className="text-cyan group-hover:text-white transition-colors duration-300">/</span>M
              </span>
            </div>
            <span className="font-sans font-medium text-sm tracking-widest uppercase hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-[-10px] group-hover:translate-x-0">
              Reminisce
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative text-[10px] font-medium uppercase tracking-[0.2em] opacity-60 hover:opacity-100 text-white transition-opacity group"
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-cyan"
                    initial={false}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-white/30 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Book CTA */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="px-8 py-3 bg-white text-black text-[11px] font-bold uppercase tracking-widest rounded-full hover:bg-cyan hover:text-white transition-colors inline-block"
            >
              <span className="relative z-10">Start Project</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-xl pointer-events-auto flex flex-col justify-center items-center"
          >
            <button
              className="absolute top-8 right-8 text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            
            <nav className="flex flex-col items-center space-y-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    className="font-display text-4xl uppercase tracking-widest hover:text-cyan transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: links.length * 0.1, duration: 0.4 }}
                className="pt-8"
              >
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-8 py-4 rounded-full bg-cyan text-black font-medium uppercase tracking-widest hover:bg-white transition-colors"
                >
                  Book A Shoot
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

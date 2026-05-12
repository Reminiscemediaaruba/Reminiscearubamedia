import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import PageTransition from "../components/PageTransition";
import { Play } from "lucide-react";

const categories = ["All", "Commercial", "Music Video", "Documentary", "Fashion"];

const projects = [
  { id: 1, title: "Neon Nights", category: "Commercial", image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2574&auto=format&fit=crop", format: "landscape" },
  { id: 2, title: "Echoes", category: "Music Video", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop", format: "portrait" },
  { id: 3, title: "Raw Edge", category: "Fashion", image: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=2670&auto=format&fit=crop", format: "square" },
  { id: 4, title: "The Maker", category: "Documentary", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2671&auto=format&fit=crop", format: "landscape" },
  { id: 5, title: "Velocity", category: "Commercial", image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2574&auto=format&fit=crop", format: "square" },
  { id: 6, title: "Vogue Fall", category: "Fashion", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2670&auto=format&fit=crop", format: "portrait" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <PageTransition>
      <div className="pt-32 min-h-screen">
        <section className="container mx-auto px-6 py-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-12 text-white"
          >
            Selected <span className="text-cyan text-glow">Works</span>
          </motion.h1>

          {/* Filter */}
          <div className="flex flex-wrap gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-sans text-xs uppercase tracking-widest border transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-white text-black border-white" 
                    : "bg-transparent text-white/60 border-white/20 hover:border-cyan hover:text-cyan"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={project.id}
                  className={`group relative overflow-hidden rounded-xl cursor-pointer bg-white/5 ${
                    project.format === 'landscape' ? 'md:col-span-2' : 
                    project.format === 'portrait' ? 'row-span-2' : ''
                  }`}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-cyan/20 transition-colors duration-500 z-10 mix-blend-overlay" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                  />
                  
                  {/* Overlay Content */}
                  <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-sans text-xs uppercase tracking-widest text-cyan mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{project.category}</p>
                        <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-widest text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{project.title}</h3>
                      </div>
                      <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center transform scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 delay-100">
                        <Play fill="white" className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
        </section>
      </div>
    </PageTransition>
  );
}

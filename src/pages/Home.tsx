import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <PageTransition>
      <div ref={containerRef} className="relative">
        {/* HERO SECTION */}
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
          {/* Background Video/Image Placeholder */}
          <motion.div 
            style={{ y: heroY, opacity: heroOpacity }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=2671&auto=format&fit=crop" 
              alt="Cinematic Background" 
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          <div className="container relative z-20 mx-auto px-6 text-center pt-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-5xl md:text-8xl lg:text-[112px] hero-text font-bold uppercase mb-8">
                Stories Worth<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-cyan opacity-90 italic">
                  Remembering.
                </span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="font-sans font-light text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 opacity-60"
            >
              We create visuals that people remember. High-end cinematic production designed for storytelling and luxury media experiences.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Link to="/portfolio" className="group rounded-full bg-white text-black px-8 py-4 font-sans font-medium uppercase tracking-widest text-sm flex items-center hover:bg-cyan hover:text-white transition-all duration-300">
                View Our Work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="group rounded-full bg-transparent border border-white/30 text-white px-8 py-4 font-sans font-medium uppercase tracking-widest text-sm flex items-center hover:bg-white/10 transition-all duration-300">
                Start A Project
              </Link>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/50 mb-4 font-medium">Scroll</span>
            <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
              <motion.div 
                className="w-full h-1/2 bg-cyan absolute top-0"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            </div>
          </motion.div>
        </section>

        {/* FEATURED REEL */}
        <section className="py-32 relative z-20">
          <div className="container mx-auto px-6 mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter uppercase text-white/90">
              Featured <span className="text-cyan text-glow">Reel</span>
            </h2>
          </div>
          
          <div className="w-full relative group cursor-pointer overflow-hidden max-w-[1600px] mx-auto group">
            <div className="absolute inset-0 bg-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none mix-blend-overlay" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-cyan transition-all duration-500">
              <Play className="text-white w-8 h-8 ml-1 group-hover:text-black transition-colors" />
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=2670&auto=format&fit=crop" 
              alt="Showreel" 
              className="w-full h-[600px] md:h-[800px] object-cover filter grayscale-[50%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s] ease-out" 
            />
          </div>
        </section>

        {/* ABOUT PREVIEW */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan/10 blur-[150px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
              >
                <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6 leading-[0.9]">
                  Visuals That<br />Leave A Mark.
                </h2>
                <p className="font-sans font-light text-white/70 text-lg mb-8 leading-relaxed max-w-md">
                  We are a premium creative production studio focused on cinematic storytelling. We blend high-end equipment with artistic vision to craft narratives that resonate.
                </p>
                
                <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                    <h3 className="font-display text-5xl font-bold text-cyan mb-2">150+</h3>
                    <p className="font-sans text-xs uppercase tracking-widest text-white/50">Projects Delivered</p>
                  </div>
                  <div>
                    <h3 className="font-display text-5xl font-bold text-cyan mb-2">10M</h3>
                    <p className="font-sans text-xs uppercase tracking-widest text-white/50">Global Views</p>
                  </div>
                </div>

                <Link to="/about" className="inline-flex items-center text-sm font-medium uppercase tracking-widest hover:text-cyan transition-colors">
                  Our Philosophy <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
              
              <div className="relative">
                <motion.div
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 1.2 }}
                   className="aspect-[3/4] rounded-2xl overflow-hidden glass-card p-2"
                >
                  <img src="https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2670&auto=format&fit=crop" alt="Behind the scenes" className="w-full h-full object-cover rounded-xl" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-40 relative text-center">
          <div className="container mx-auto px-6 relative z-10">
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-12 max-w-4xl mx-auto">
              Your story deserves more than ordinary visuals.
            </h2>
            <Link to="/contact" className="inline-flex items-center space-x-4 bg-white text-black px-12 py-6 rounded-full font-sans font-bold uppercase tracking-widest hover:bg-cyan hover:text-black hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(0,194,255,0.3)]">
              <span>Let's Create</span>
              <ArrowRight />
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

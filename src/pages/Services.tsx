import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Video, Camera, Scissors, MonitorPlay, Zap, Megaphone } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { Link } from "react-router-dom";

const services = [
  {
    id: "videography",
    title: "Cinematic Videography",
    desc: "From short films to comprehensive documentaries, we produce visually stunning videos that captivate and inspire. High-end equipment meets creative vision.",
    icon: Video,
    image: "https://images.unsplash.com/photo-1588716765715-dd0e51381dd2?q=80&w=2670&auto=format&fit=crop",
    pricing: "Starting at $5,000"
  },
  {
    id: "photography",
    title: "Commercial Photography",
    desc: "Stunning, high-resolution imagery for lifestyle, product, and editorial campaigns. We capture the perfect moment, every time.",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2670&auto=format&fit=crop",
    pricing: "Starting at $2,500"
  },
  {
    id: "editing",
    title: "Post-Production",
    desc: "Expert editing, industry-standard color grading, immersive sound design, and stunning visual effects that bring raw footage to life.",
    icon: Scissors,
    image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?q=80&w=2670&auto=format&fit=crop",
    pricing: "Custom Quote"
  },
  {
    id: "commercial",
    title: "Brand Campaigns",
    desc: "Full-scale commercial productions designed to elevate your brand. From concept development to final broadcast delivery.",
    icon: MonitorPlay,
    image: "https://images.unsplash.com/photo-1605371924599-2d0265da2c06?q=80&w=2670&auto=format&fit=crop",
    pricing: "Starting at $10,000"
  },
];

export default function Services() {
  return (
    <PageTransition>
      <div className="pt-32 min-h-screen relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan/10 blur-[150px] rounded-full pointer-events-none" />
        
        <section className="container mx-auto px-6 py-20 pb-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center max-w-3xl mx-auto mb-24"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6 drop-shadow-2xl">
              Elevate Your<br />
              <span className="text-cyan text-glow">Visual Standard.</span>
            </h1>
            <p className="font-sans font-light text-xl text-white/70">
              Premium production services tailored for brands that refuse to blend in.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex flex-col justify-end aspect-[4/5] md:aspect-square"
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20 z-10 group-hover:via-black/60 transition-all duration-700" />
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover filter grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out" />
                </div>

                {/* Content */}
                <div className="relative z-20 p-8 md:p-12 h-full flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center mb-6 text-cyan group-hover:scale-110 group-hover:bg-cyan group-hover:text-black transition-all duration-300">
                    <service.icon size={20} />
                  </div>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-widest mb-4 text-white drop-shadow-lg">{service.title}</h3>
                  <p className="font-sans font-light text-white/80 mb-8 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {service.desc}
                  </p>
                  
                  <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    <span className="font-sans text-xs uppercase tracking-widest text-cyan">{service.pricing}</span>
                    <Link to="/contact" className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

                {/* Hover Glow Edge effect */}
                <div className="absolute inset-0 rounded-3xl border-2 border-cyan/0 group-hover:border-cyan/50 transition-colors duration-700 z-30 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

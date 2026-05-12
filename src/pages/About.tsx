import React from "react";
import { motion } from "motion/react";
import PageTransition from "../components/PageTransition";

export default function About() {
  return (
    <PageTransition>
      <div className="pt-32 min-h-screen">
        <section className="container mx-auto px-6 py-20 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <h1 className="font-display text-5xl md:text-8xl font-bold tracking-tighter uppercase mb-6 drop-shadow-2xl">
              We capture what<br />
              <span className="text-cyan text-glow">words cannot.</span>
            </h1>
          </motion.div>
        </section>

        <section className="py-20 relative overflow-hidden">
           <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyan/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />
           <div className="container mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                   <motion.div
                     initial={{ opacity: 0, scale: 0.95 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 1 }}
                     className="glass-card p-2 rounded-2xl"
                   >
                     <img src="https://images.unsplash.com/photo-1518131379434-6019b787dc89?q=80&w=2574&auto=format&fit=crop" alt="Director on set" className="w-full h-full object-cover rounded-xl filter grayscale-[30%]" />
                   </motion.div>
                </div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  <h2 className="font-display text-3xl font-bold uppercase tracking-widest text-cyan mb-6">Our Philosophy</h2>
                  <div className="space-y-6 font-sans font-light text-lg text-white/80 leading-relaxed">
                    <p>
                      At Reminisce Media, we believe that the most powerful marketing doesn't look like marketing at all. It looks like a story. It feels like an emotion.
                    </p>
                    <p>
                      Founded by a team of filmmakers and commercial creatives, we bridge the gap between high-end cinematic production and strategic brand storytelling.
                    </p>
                    <p>
                      We don't just point a camera and press record. We design experiences. We meticulously craft lighting, sound, and composition to ensure that every frame serves the narrative.
                    </p>
                  </div>
                </motion.div>
              </div>
           </div>
        </section>

        <section className="py-32 container mx-auto px-6 border-t border-white/10">
           <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-16 text-center text-white/90">
             The <span className="text-cyan">Process</span>
           </h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { num: "01", title: "Pre-Production", desc: "Storyboarding, location scouting, casting, and creative direction. We plan every detail before we ever press record." },
               { num: "02", title: "Production", desc: "Execution on set. Utilizing cinema cameras, masterful lighting, and precise direction to capture breathtaking visuals." },
               { num: "03", title: "Post-Production", desc: "The magic happens here. Color grading, sound design, VFX, and editing to bring the vision to life." }
             ].map((step, i) => (
               <motion.div
                 key={step.num}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.2, duration: 0.8 }}
                 className="p-8 border border-white/10 rounded-2xl glass-card relative overflow-hidden group hover:border-cyan/50 transition-colors duration-500"
               >
                 <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-5 font-display text-[120px] font-bold group-hover:text-cyan group-hover:opacity-10 transition-all duration-500 pointer-events-none">
                   {step.num}
                 </div>
                 <h3 className="font-display text-2xl font-bold tracking-widest uppercase mb-4 text-white relative z-10">{step.title}</h3>
                 <p className="font-sans font-light text-white/60 leading-relaxed relative z-10">{step.desc}</p>
               </motion.div>
             ))}
           </div>
        </section>

      </div>
    </PageTransition>
  );
}

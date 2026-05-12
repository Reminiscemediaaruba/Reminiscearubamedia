import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import PageTransition from "../components/PageTransition";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="pt-32 min-h-screen relative">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan/10 blur-[150px] rounded-full pointer-events-none" />
        
        <section className="container mx-auto px-6 py-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1 }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6 drop-shadow-2xl">
                Let's create<br />
                <span className="text-cyan text-glow">unforgettable.</span>
              </h1>
              <p className="font-sans font-light text-xl text-white/70 mb-12 max-w-md leading-relaxed">
                Whether you have a fully formed concept or just a spark of an idea, we want to hear about it.
              </p>
              
              <div className="space-y-8 font-sans">
                <div>
                  <h4 className="font-medium uppercase tracking-widest text-xs text-white/40 mb-2">Email</h4>
                  <a href="mailto:hello@reminiscemedia.com" className="text-xl hover:text-cyan transition-colors">hello@reminiscemedia.com</a>
                </div>
                <div>
                  <h4 className="font-medium uppercase tracking-widest text-xs text-white/40 mb-2">Location</h4>
                  <p className="text-xl text-white/80">123 Creative Studio Way<br/>Los Angeles, CA 90028</p>
                </div>
              </div>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1, delay: 0.2 }}
               className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full min-h-[400px] text-center"
                  >
                    <div className="w-20 h-20 bg-cyan/20 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-cyan" />
                    </div>
                    <h3 className="font-display text-3xl font-bold uppercase tracking-widest mb-4">Request Sent</h3>
                    <p className="text-white/70 font-light max-w-sm">
                      We've received your inquiry and will be in touch shortly to discuss your vision.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-sans text-xs uppercase tracking-widest text-white/60 pl-4">Name</label>
                        <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-cyan/50 focus:bg-white/10 transition-all text-white font-light placeholder:text-white/20" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="font-sans text-xs uppercase tracking-widest text-white/60 pl-4">Email</label>
                        <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-cyan/50 focus:bg-white/10 transition-all text-white font-light placeholder:text-white/20" placeholder="john@example.com" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-sans text-xs uppercase tracking-widest text-white/60 pl-4">Service of Interest</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-cyan/50 focus:bg-white/10 transition-all text-white/80 font-light appearance-none text-base">
                        <option value="commercial">Commercial Production</option>
                        <option value="videography">Cinematic Videography</option>
                        <option value="photography">Commercial Photography</option>
                        <option value="editing">Post-Production</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="font-sans text-xs uppercase tracking-widest text-white/60 pl-4">Project Details</label>
                      <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 focus:outline-none focus:border-cyan/50 focus:bg-white/10 transition-all text-white font-light placeholder:text-white/20 resize-none" placeholder="Tell us about your brand and vision..."></textarea>
                    </div>

                    <div className="pt-4">
                      <button 
                        type="submit" 
                        disabled={formState === "submitting"}
                        className="w-full group rounded-full bg-cyan text-black px-8 py-4 font-sans font-bold uppercase tracking-widest text-sm flex items-center justify-center hover:bg-white transition-all duration-300 disabled:opacity-50"
                      >
                        {formState === "submitting" ? "Sending..." : "Submit Inquiry"}
                        {!formState && <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />

      <div className="container mx-auto px-6 grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div className="relative z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 text-primary font-mono text-sm tracking-widest uppercase"
          >
            <Terminal size={16} />
            <span>Crafting scalable MERN applications</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter text-slate-900"
          >
            Full <span className="text-primary italic">Stack</span> <br /> 
            Builder.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-body text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed"
          >
         I build complete applications using the MERN stack, focusing on performance, reliability, and user-friendly design. I aim to create experiences that are both powerful and easy to use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-6 pt-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-3 bg-gradient-to-r from-primary to-primary-container px-8 py-4 rounded-xl font-display font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/20"
            >
              View Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="group flex items-center gap-3 bg-surface-high border border-outline-variant/30 px-8 py-4 rounded-xl font-display font-bold text-foreground transition-all duration-300 hover:bg-surface-highest"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Asymmetric Illustration/Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative hidden md:block"
        >
          <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl bg-surface-low border border-outline-variant/20 transform rotate-3 hover:rotate-0 transition-transform duration-700">
            {/* Mosaic/Pattern inside the square */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-4 p-8 opacity-20 group">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="bg-primary/50 rounded-sm hover:scale-110 transition-transform duration-500" />
              ))}
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="text-[200px] font-black opacity-5 select-none font-display">MERN</div>
            </div>
            
            {/* Kinetic floating cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -right-12 w-48 h-32 bg-surface-high/80 backdrop-blur-xl rounded-2xl border border-outline-variant/30 shadow-2xl p-4"
            >
              <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center mb-2">
                <div className="w-4 h-4 rounded-full bg-secondary shadow-[0_0_10px_#4cd7f6]" />
              </div>
              <div className="h-2 w-full bg-foreground/10 rounded-full mb-2" />
              <div className="h-2 w-2/3 bg-foreground/10 rounded-full" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-1/4 -left-12 w-40 h-40 bg-primary/10 backdrop-blur-xl rounded-full border border-primary/20 flex items-center justify-center"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/40 to-primary-container/40 animate-pulse" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

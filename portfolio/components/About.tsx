"use client";

import { motion } from "framer-motion";
import { Fingerprint, Code, Server, Database } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 relative bg-surface-low/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="sticky top-32 space-y-6"
          >
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Fingerprint size={32} />
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight">How I Build</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
            
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-high/50 border border-outline-variant/10">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Code size={20} />
                </div>
                <span className="font-body font-medium">Design That Feels Right</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-high/50 border border-outline-variant/10">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Server size={20} />
                </div>
                <span className="font-body font-medium">Engine Behind the Experience</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-high/50 border border-outline-variant/10">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/5 text-white/70">
                  <Database size={20} />
                </div>
                <span className="font-body font-medium">Data That Drives Decisions</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-2xl font-body leading-relaxed text-slate-700 first-letter:text-6xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
“I’m passionate about solving complex problems and turning ideas into smooth, high-performing web applications. I specialize in the MERN stack (MongoDB, Express, React, Node.js) and enjoy building scalable, efficient systems from the ground up. From designing user-friendly interfaces to handling backend logic, I focus on creating seamless digital experiences that are both reliable and easy to use.”              </p>
              <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xl my-10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Code size={120} />
                 </div>
                 <p className="text-lg font-body leading-relaxed italic text-primary relative z-10">
 I go beyond writing code I design and build complete solutions. From optimizing MongoDB queries for better performance to creating responsive React interfaces, I focus on speed, accessibility, and clean, maintainable architecture.                </p>
              </div>
              <p className="text-xl font-body leading-relaxed text-slate-600">
For me, coding is not just about functionality it’s about building with purpose. I blend backend engineering with creative frontend design to create applications that are efficient, scalable, and visually engaging.              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-outline-variant/20">
             
              <div>
                <div className="text-4xl font-display font-black text-primary">25+</div>
                <div className="text-sm font-body text-foreground/50 uppercase tracking-widest mt-2">Projects Delivered</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

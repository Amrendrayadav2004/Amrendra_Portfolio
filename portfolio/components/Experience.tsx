"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  type: "work" | "education";
}

const experience: ExperienceItem[] = [
  {
    title: "Freelance Web Developer",
    company: "Self-Employed",
    period: "2024 - Present",
    description: "Developed full-stack web applications using the MERN stack (MongoDB, Express, React, Node.js). Designed and implemented REST APIs and backend systems. ",
    type: "work",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-surface-low/30">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-5xl font-black mb-20 tracking-tighter text-center">
          Building <span className="text-primary italic">My Path</span>
        </h2>

        <div className="max-w-4xl mx-auto space-y-12">
          {experience.map((item, index) => (
            <motion.div
              key={item.title + index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative grid md:grid-cols-[200px_1fr] gap-8 p-8 rounded-3xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-primary/20 transition-all duration-300 shadow-sm"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary font-mono text-sm uppercase tracking-wider">
                  {item.type === "work" ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                  <span>{item.type === "work" ? "Experience" : "Education"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm font-body">
                  <Calendar size={14} />
                  <span>{item.period}</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold text-slate-900">{item.title}</h3>
                <div className="text-slate-500 font-body font-medium">{item.company}</div>
                <p className="font-body text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>


              {/* Connector line for mobile */}
              <div className="absolute left-0 top-1/2 -ml-4 w-4 h-px bg-primary/20 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

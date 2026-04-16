"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux","html","css","javascript"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express", "REST APIs", "WebSockets"],
  },
  {
    name: "Database",
    skills: ["MongoDB", "Prisma","sql"],
  },
  {
    name: "DevOps",
    skills: ["Docker","AWS","Vercel", "Git"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-20 text-center">
          <h2 className="font-display text-5xl font-black mb-4 tracking-tighter uppercase">
            TECHNICAL <span className="text-secondary">PRISM</span>
          </h2>
          <div className="h-1 w-20 bg-secondary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-primary/20 transition-all duration-300 shadow-sm"
            >
              <h3 className="font-display text-lg font-bold mb-6 text-slate-400 uppercase tracking-widest">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-slate-50 text-primary text-sm font-body font-semibold border border-slate-100 hover:border-primary/30 transition-colors shadow-sm"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>

          ))}
        </div>
      </div>
    </section>
  );
}

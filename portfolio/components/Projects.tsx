"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code, Eye } from "lucide-react";

const projects = [
  {
    title: "Full Stack Todo Application",
    description: "A complete task management application built using the MERN stack, allowing users to create, update, and manage their daily tasks efficiently. Implemented secure authentication, real-time updates, and a responsive UI for a seamless user experience.",
    tech: ["React", "Node.js", "MongoDB", "javascript", "tailwind", "express", "React toastify"],
    color: "from-blue-500 to-indigo-600",
    icon: <ExternalLink size={24} />,
    github: "https://github.com/Amrendrayadav2004/nextjs-todo-app",
    demo: "#"
  },
  {
    title: "ai-chat-app",
    description: "AI Chat App is a modern conversational interface built with Next.js that delivers real-time, streaming AI responses using advanced language models, featuring a clean UI and Markdown-rendered messages. ",
    tech: ["Next.js", "tailwind", "javascript",],
    color: "from-cyan-400 to-blue-500",
    icon: <ExternalLink size={24} />,
    github: "https://github.com/Amrendrayadav2004/ai-chat-app",
    demo: "#"
  },
  {
    title: "E-Commerce Website",
    description: " A frontend e-commerce application built using Next.js and ShadCN UI, with product browsing, cart functionality, and Stripe checkout integration.  ",
    tech: ["Next.js", "ShadCN UI", "Stripe"],
    color: "from-indigo-400 to-purple-600",
    icon: <Code size={24} />,
    github: "https://github.com/Amrendrayadav2004/E-Commerce",
    demo: "#"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter">
              RECENT <br /> <span className="text-secondary">DEPLOYMENTS</span>
            </h2>
            <p className="font-body text-foreground/50 max-w-md">
              These projects tell the story of how I turn ideas into fully functional products, handling everything from backend logic to seamless user experiences.
            </p>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden md:block h-px w-32 bg-outline-variant/30 mb-8"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col bg-slate-50 rounded-3xl p-8 border border-slate-200 hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 overflow-hidden"
            >
              {/* Image Placeholder with high roundedness */}
              <div className={`aspect-video w-full rounded-2xl bg-gradient-to-br ${project.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500 flex items-center justify-center mb-8 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
                <div className="relative z-10 text-primary/40 transform group-hover:scale-110 transition-transform duration-500">
                  {project.icon}
                </div>
              </div>


              <h3 className="font-display text-2xl font-bold mb-4">{project.title}</h3>
              <p className="font-body text-foreground/60 mb-8 leading-relaxed flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-surface-high border border-outline-variant/20 text-xs font-medium text-secondary/80">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a 
                  href={project.demo} 
                  target={project.demo !== "#" ? "_blank" : undefined}
                  rel={project.demo !== "#" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 font-display font-bold text-sm text-primary hover:text-primary-container transition-colors group/link"
                >
                  <Eye size={18} />
                  Demo
                  <span className="block h-px w-0 bg-primary group-hover/link:w-full transition-all duration-300" />
                </a>
                <a 
                  href={project.github} 
                  target={project.github !== "#" ? "_blank" : undefined}
                  rel={project.github !== "#" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 font-display font-bold text-sm text-foreground/50 hover:text-foreground transition-colors group/link"
                >
                  <Code size={18} />
                  Github
                  <span className="block h-px w-0 bg-foreground/50 group-hover/link:w-full transition-all duration-300" />
                </a>
              </div>

              {/* Decorative accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

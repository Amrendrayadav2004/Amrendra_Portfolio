"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, Code, User, Globe, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto rounded-[3rem] bg-white border border-slate-200 overflow-hidden shadow-2xl grid md:grid-cols-2">
          <div className="p-12 md:p-20 space-y-12 bg-slate-50/50">
            <div className="space-y-6">
              <h2 className="font-display text-5xl font-black tracking-tighter text-slate-900">
                LET'S <span className="text-primary italic">CONNECT</span>
              </h2>
              <p className="font-body text-slate-600 leading-relaxed text-lg">
                Whether you have a specific project in mind or just want to chat about the latest in the MERN ecosystem, I'm always open to new opportunities.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="font-display font-bold text-slate-400 uppercase tracking-widest text-sm">Direct Contact</h3>
              <div className="space-y-4">
                <a href="mailto:contact@amrendra.dev" className="flex items-center gap-4 group">
                  <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-white border border-slate-200 group-hover:border-primary/50 transition-colors shadow-sm">
                    <Mail size={20} className="text-primary" />
                  </div>
                  <span className="font-body text-lg font-medium text-slate-700">amrendra11a1650@gmail.com</span>
                </a>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <span className="font-body text-lg font-medium text-slate-700">Remote / India</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <span className="font-body text-lg font-medium text-slate-700">Mobile No. 8809335125</span>
                  
                  <a 
                    href="https://wa.me/918809335125"
                    target="_blank"
                    className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all duration-300 shadow-sm ml-auto"
                  >
                    <MessageCircle size={18} />
                    <span className="text-sm font-bold uppercase tracking-wider">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-display font-bold text-slate-400 uppercase tracking-widest text-sm">Network</h3>
              <div className="flex gap-4">
                {[
                  { icon: <Code />, href: "https://github.com/Amrendrayadav2004" },
                  { icon: <User />, href: "https://linkedin.com/in/amrendrayadav2004" },
                  { icon: <Globe />, href: "#" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="h-14 w-14 flex items-center justify-center rounded-2xl bg-white border border-slate-200 hover:border-primary/50 hover:bg-slate-50 transition-all duration-300 text-slate-400 hover:text-primary shadow-sm"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-12 md:p-20 flex flex-col justify-center border-l border-slate-200">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Full Name</label>
                <input
                  type="text"
                  placeholder="Amrendra Singh"
                  className="w-full h-16 bg-slate-50 border border-slate-200 rounded-2xl px-6 focus:border-primary/50 focus:bg-white focus:outline-none transition-all placeholder:text-slate-300 font-body text-slate-900 shadow-inner"
                />
              </div>
              <div className="space-y-2">
                <label className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Email Address</label>
                <input
                  type="email"
                  placeholder="amrendra@example.com"
                  className="w-full h-16 bg-slate-50 border border-slate-200 rounded-2xl px-6 focus:border-primary/50 focus:bg-white focus:outline-none transition-all placeholder:text-slate-300 font-body text-slate-900 shadow-inner"
                />
              </div>
              <div className="space-y-2">
                <label className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Project Brief</label>
                <textarea
                  placeholder="Describe your vision..."
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 focus:border-primary/50 focus:bg-white focus:outline-none transition-all placeholder:text-slate-300 font-body text-slate-900 resize-none shadow-inner"
                />
              </div>
              <button
                type="submit"
                className="w-full h-16 bg-gradient-to-r from-primary to-primary-container rounded-2xl font-display font-bold text-white flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-primary/20 group"
              >
                Launch Connection
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

  );
}

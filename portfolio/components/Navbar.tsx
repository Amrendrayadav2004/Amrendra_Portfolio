"use client";

import { motion } from "framer-motion";
import { Menu, X, Code, ExternalLink, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-2xl px-6 py-3 transition-all duration-300 ${
          scrolled
            ? "bg-white/70 shadow-xl shadow-slate-200/50 backdrop-blur-xl border border-white/20"
            : "bg-transparent"
        }`}
      >
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-container text-white font-bold text-lg">
            A
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-foreground transition-all duration-300">
            Amrendra Kumar
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-body text-sm font-semibold text-foreground/60 hover:text-primary transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full group-hover:left-0" />
            </Link>
          ))}
          <div className="h-4 w-px bg-slate-200" />
          <div className="flex items-center gap-4">
            <a href="https://github.com/Amrendrayadav2004" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
              <Code size={20} />
            </a>
            <a href="https://linkedin.com/in/amrendrayadav2004" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
              <ExternalLink size={20} />
            </a>
          </div>
        </div>


        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-4 top-20 z-40 md:hidden flex flex-col gap-4 rounded-2xl bg-surface-high p-6 shadow-2xl border border-outline-variant/20 backdrop-blur-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-display text-lg font-medium text-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}

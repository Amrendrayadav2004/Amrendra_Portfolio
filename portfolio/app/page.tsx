import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";



export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
       
      </main>
      
      <footer className="py-12 border-t border-outline-variant/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-body text-sm text-foreground/40">
            © {new Date().getFullYear()} Amrendra kumar.
          </p>
          <div className="flex gap-8">
            <a href="#about" className="text-sm font-body text-foreground/40 hover:text-primary transition-colors">Architecture</a>
            <a href="#projects" className="text-sm font-body text-foreground/40 hover:text-primary transition-colors">Manifesto</a>
            <a href="#contact" className="text-sm font-body text-foreground/40 hover:text-primary transition-colors">Connection</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


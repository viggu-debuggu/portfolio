import React from 'react';
import { Navbar } from './components/portfolio/Navbar';
import { Hero } from './components/portfolio/Hero';
import { About } from './components/portfolio/About';
import { Skills } from './components/portfolio/Skills';
import { Projects } from './components/portfolio/Projects';
import { Profiles } from './components/portfolio/Profiles';
import { Education } from './components/portfolio/Education';
import { Contact } from './components/portfolio/Contact';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Profiles />
        <Education />
        <Contact />
      </main>
      
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border mt-20">
        <p>© {new Date().getFullYear()} Kallepalli Vignesh. All rights reserved.</p>
        <p className="mt-1 flex items-center justify-center gap-1">
          Designed with <span className="text-accent">♥</span> for AI & ML
        </p>
      </footer>
    </div>
  );
}

export default App;

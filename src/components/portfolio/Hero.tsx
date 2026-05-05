import React, { useState, useEffect } from 'react';
import { Section } from './Section';
import { ArrowRight, Mail, MapPin, GraduationCap } from 'lucide-react';
import profileImg from '@/assets/profile.jpg';

const TYPING_WORDS = ["AI", "Machine Learning", "Java", "Flutter", "Problem Solving"];

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPING_WORDS[wordIndex];
    
    let timeout: NodeJS.Timeout;

    if (!isDeleting && text === currentWord) {
      // Pause at the end of the word
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && text === '') {
      // Pause before starting the next word
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % TYPING_WORDS.length);
    } else {
      // Typing or deleting
      timeout = setTimeout(() => {
        setText(
          currentWord.substring(0, text.length + (isDeleting ? -1 : 1))
        );
      }, isDeleting ? 50 : 100);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <Section id="home" className="pt-32 md:pt-40 lg:pt-48 min-h-screen flex items-center">
      <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-center w-full">
        {/* Left Column */}
        <div className="flex flex-col items-start space-y-6">
          <div className="glass rounded-full px-4 py-1.5 flex items-center gap-2 text-sm text-muted-foreground animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Open to opportunities
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight text-foreground animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Building Intelligent Systems to Solve Real-World Problems
          </h1>
          
          <div className="text-xl md:text-2xl font-medium text-muted-foreground animate-fade-up" style={{ animationDelay: '0.2s' }}>
            AI/ML Engineer · <span className="text-foreground">{text}</span>
            <span className="animate-blink">|</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <a href="#projects" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-2 shadow-[0_0_20px_-5px_var(--glow)] hover:shadow-[0_0_30px_-5px_var(--glow)] transition-all hover:-translate-y-0.5">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="px-6 py-3 rounded-full glass hover-glow font-medium flex items-center gap-2">
              <Mail size={18} /> Contact Me
            </a>
          </div>
          
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground pt-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-1.5">
              <MapPin size={16} /> Tirupati, India
            </div>
            <div className="flex items-center gap-1.5">
              <GraduationCap size={16} /> B.Tech CSE (AI & ML)
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="relative flex justify-center md:justify-end animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 animate-float">
            {/* Halo behind */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl scale-110"></div>
            
            {/* Image Container with Gradient Border */}
            <div className="absolute inset-0 p-[2px] bg-gradient-to-tr from-primary via-accent to-primary/50 rounded-full glow-ring">
              <div className="w-full h-full rounded-full overflow-hidden bg-background">
                <img 
                  src={profileImg} 
                  alt="Kallepalli Vignesh" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

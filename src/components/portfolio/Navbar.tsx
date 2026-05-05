import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Download } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Profiles', href: '#profiles' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center mt-4 px-4 transition-all duration-300">
      <nav
        className={cn(
          "flex items-center justify-between w-full max-w-6xl px-6 py-3 transition-all duration-300",
          scrolled ? "glass rounded-full" : "bg-transparent rounded-none"
        )}
      >
        <div className="flex items-center font-bold text-xl tracking-tighter">
          KV<span className="text-gradient">.</span>
        </div>

        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-muted-foreground">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="/resume.docx"
            download="VIGNESH_RESUME.docx"
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full glass hover-glow text-foreground"
          >
            <Download size={16} />
            Resume
          </a>
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors shadow-[0_0_15px_-3px_var(--glow)] hover:shadow-[0_0_25px_-5px_var(--glow)]"
          >
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  );
}

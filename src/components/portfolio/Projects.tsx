import React, { useState } from 'react';
import { Section } from './Section';
import { BrainCircuit, ShieldCheck, LineChart, Github, Search } from 'lucide-react';

const projects = [
  {
    title: "AdVision AI",
    tag: "Intelligent Advertising Agent",
    description: "Combines Computer Vision and NLP to identify the optimal ad placement directly inside content.",
    highlight: "Non-intrusive, context-aware advertising.",
    icon: <BrainCircuit size={28} className="text-primary" />,
    github: "https://github.com/viggu-debuggu",
    demo: "#"
  },
  {
    title: "Solar Panel Detector",
    tag: "Computer Vision Project",
    description: "Machine learning-based system for detecting and analyzing solar panels in images, enabling smart energy infrastructure monitoring and automation.",
    highlight: "Smart energy infrastructure monitoring.",
    icon: <ShieldCheck size={28} className="text-accent" />,
    github: "https://github.com/viggu-debuggu/solar-panel-detector",
    demo: "#"
  }
];

export function Projects() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter(project => 
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    project.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Section id="projects" eyebrow="Portfolio" title="Featured Projects">
      
      {/* Project Search Bar */}
      <div className="mb-10 max-w-md relative animate-fade-up">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search size={18} className="text-muted-foreground" />
        </div>
        <input 
          type="text"
          placeholder="Search projects by name, tag or keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-background/50 border border-border rounded-full py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project, index) => (
            <div 
              key={project.title} 
              className="glass rounded-2xl p-6 hover-glow flex flex-col animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-background to-secondary/50 flex items-center justify-center border border-border mb-6">
                {project.icon}
              </div>
              
              <div className="mb-4 flex-grow">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.tag}</span>
                <h3 className="text-xl font-semibold text-foreground mt-1 mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-sm font-medium text-foreground mb-4">
                  <span className="text-accent mr-2">✦</span>
                  {project.highlight}
                </p>
                <div className="flex items-center gap-3">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 flex-1 py-2 text-xs font-medium bg-secondary/40 hover:bg-secondary/80 rounded-full transition-colors border border-border/50 text-foreground"
                  >
                    <Github size={14} /> Source Code
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-muted-foreground glass rounded-2xl">
            No projects found matching "{searchQuery}".
          </div>
        )}
      </div>
    </Section>
  );
}

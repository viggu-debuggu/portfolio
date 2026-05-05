import React from 'react';
import { Section } from './Section';
import { Code2, Brain, Globe, Wrench, Database } from 'lucide-react';

const skills = [
  {
    title: "Programming",
    icon: <Code2 size={24} className="text-primary" />,
    items: ["C", "Java", "Python", "Dart"]
  },
  {
    title: "AI / ML",
    icon: <Brain size={24} className="text-accent" />,
    items: ["Machine Learning", "NLP", "Computer Vision"]
  },
  {
    title: "Web",
    icon: <Globe size={24} className="text-blue-400" />,
    items: ["HTML", "CSS"]
  },
  {
    title: "Tools",
    icon: <Wrench size={24} className="text-orange-400" />,
    items: ["Git", "Figma"]
  },
  {
    title: "Databases",
    icon: <Database size={24} className="text-purple-400" />,
    items: ["DBMS Concepts"]
  }
];

export function Skills() {
  return (
    <Section id="skills" eyebrow="Expertise" title="Technical Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <div 
            key={skill.title} 
            className="glass rounded-2xl p-6 hover-glow flex flex-col gap-4 animate-fade-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center border border-border">
              {skill.icon}
            </div>
            <h3 className="text-xl font-semibold text-foreground">{skill.title}</h3>
            <div className="flex flex-wrap gap-2 mt-auto pt-2">
              {skill.items.map(item => (
                <span 
                  key={item} 
                  className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground border border-border"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

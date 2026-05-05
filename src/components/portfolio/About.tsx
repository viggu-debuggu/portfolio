import React from 'react';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Who I Am">
      <div className="glass rounded-2xl p-8 md:p-10 hover-glow">
        <p className="text-lg md:text-xl leading-relaxed text-muted-foreground font-medium">
          Motivated and detail-oriented Computer Science Engineering student with strong foundations in <span className="text-foreground">Artificial Intelligence, Machine Learning, Java, and Flutter</span>. Passionate about solving real-world problems through intelligent systems and continuously learning emerging technologies. Skilled in building impactful projects and working with modern development tools.
        </p>
      </div>
    </Section>
  );
}

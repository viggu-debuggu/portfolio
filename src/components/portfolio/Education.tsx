import React from 'react';
import { Section } from './Section';
import { GraduationCap, Award, Zap } from 'lucide-react';

const education = [
  {
    degree: "B.Tech, CSE (AI & ML)",
    institution: "Mohan Babu University",
    year: "2023 — Present"
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Board of Intermediate Education",
    year: "Score: 97.1%"
  },
  {
    degree: "SSC",
    institution: "Board of Secondary Education",
    year: "Score: 98.3%"
  }
];

const certifications = [
  { title: "AI Strategy & Business Intelligence Internship | AICTE | CSRBOX", issuer: "IBM SkillsBuild" },
  { title: "Applied Generative AI", issuer: "Infosys Springboard" },
  { title: "DevOps Specialist Certification", issuer: "" },
  { title: "ServiceNow Certified Application Developer (CAD)", issuer: "ServiceNow" },
  { title: "ServiceNow Certified System Administrator (CSA)", issuer: "ServiceNow" }
];

const softSkills = ["Leadership", "Problem Solving", "Teamwork", "Adaptability", "Time Management"];

export function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education & Certifications">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Education Timeline */}
        <div className="animate-fade-up">
          <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
            <GraduationCap className="text-primary" />
            Education
          </h3>
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {education.map((item, index) => (
              <div key={item.degree} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                {/* Node */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary/80 group-hover:bg-primary group-hover:scale-110 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-all ml-0 md:ml-0"></div>
                
                {/* Card */}
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] glass p-5 rounded-2xl hover-glow ml-4 md:ml-0">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-primary mb-1">{item.year}</span>
                    <h4 className="text-lg font-bold text-foreground">{item.degree}</h4>
                    <p className="text-muted-foreground text-sm mt-1">{item.institution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certs & Skills */}
        <div className="flex flex-col gap-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          {/* Certifications */}
          <div className="glass rounded-2xl p-6 hover-glow flex-1">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
              <Award className="text-accent" />
              Certifications
            </h3>
            <div className="flex flex-col gap-3">
              {certifications.map((cert, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/30 border border-border">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <Award size={16} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm leading-tight">{cert.title}</h4>
                    {cert.issuer && <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glass rounded-2xl p-6 hover-glow flex-1">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
              <Zap className="text-orange-400" />
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span 
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm font-medium glass border border-border/50 text-foreground hover:bg-primary/10 hover:border-primary/30 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

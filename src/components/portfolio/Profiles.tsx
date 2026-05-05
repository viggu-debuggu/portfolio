import React from 'react';
import { Section } from './Section';
import { Code, Terminal, Github } from 'lucide-react';

const profiles = [
  {
    name: "LeetCode",
    handle: "@vignesh_759",
    url: "https://leetcode.com/u/vignesh_759/",
    icon: <Code size={24} className="text-orange-400" />
  },
  {
    name: "HackerRank",
    handle: "@vignesh93917",
    url: "https://www.hackerrank.com/profile/vignesh93917",
    icon: <Terminal size={24} className="text-green-500" />
  },
  {
    name: "GitHub",
    handle: "@viggu-debuggu",
    url: "https://github.com/viggu-debuggu",
    icon: <Github size={24} className="text-foreground" />
  }
];

export function Profiles() {
  return (
    <Section id="profiles" eyebrow="Online Presence" title="Coding Profiles">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {profiles.map((profile, index) => (
          <a
            key={profile.name}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-2xl p-6 hover-glow flex items-center gap-4 animate-fade-up group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center border border-border group-hover:scale-110 transition-transform">
              {profile.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{profile.name}</h3>
              <p className="text-sm text-muted-foreground">{profile.handle}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}

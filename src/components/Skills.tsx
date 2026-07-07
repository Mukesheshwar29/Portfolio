'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layout, Server, Database, BrainCircuit, Cloud } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const skillCategories = [
  {
    title: 'Programming',
    icon: Terminal,
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    title: 'Core Concepts',
    icon: BrainCircuit,
    skills: ['DSA', 'OOPS'],
  },
  {
    title: 'Web Technologies',
    icon: Layout,
    skills: ['HTML', 'CSS', 'React', 'Figma'],
  },
  {
    title: 'AI & Data Science',
    icon: BrainCircuit,
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Generative AI'],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    title: 'Tools',
    icon: Cloud,
    skills: ['VSCode', 'Git', 'GitHub', 'Canva', 'Power BI', 'WebFlow', 'Illustrator'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="space-y-4 mb-16">
          <Badge variant="outline" className="border-foreground/20 text-xs px-3 py-1 font-semibold uppercase tracking-wider">
            Technical Stack
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Expertise & Skill Grid</h2>
          <p className="text-muted-foreground mt-2 max-w-xl">
            A comprehensive set of tools, libraries, and frameworks I leverage to design scalable software architectures and train predictive systems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="h-full border border-border/80 bg-card/50 hover:border-foreground/20 transition-all duration-300">
                  <CardHeader className="flex flex-row items-center gap-3 border-b border-border/40 pb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <CardTitle className="text-base font-bold tracking-tight">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs px-3 py-1 bg-background hover:bg-secondary transition-colors cursor-default"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

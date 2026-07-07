'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Code, Brain, Cpu, Rocket, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const timelineData: TimelineEvent[] = [
  {
    year: '2022',
    title: 'Started Programming Journey',
    description: 'Began building coding foundations, focusing on algorithms, object-oriented principles, and data structures using Python and Java.',
    icon: Code,
  },
  {
    year: '2023',
    title: 'Academic Focus: AI & Data Science',
    description: 'Transitioned into my formal undergraduate specialization. Deeply explored statistical machine learning, deep learning theory, and data pipeline construction.',
    icon: Brain,
  },
  {
    year: '2024',
    title: 'Engineered Multi-Domain AI Projects',
    description: 'Focussed on hands-on deployment. Developed full-stack civic tech, crop diagnostics pipelines, and custom vision/generative systems.',
    icon: Cpu,
  },
  {
    year: '2025',
    title: 'Advanced AI Engineering & Research',
    description: 'Deepened research in Retrieval-Augmented Generation, stateful multi-agent orchestrators, and automated MLOps pipelines.',
    icon: Rocket,
  },
  {
    year: 'Future',
    title: 'AI Engineer Building Global Impact',
    description: 'Committed to scaling production-grade intelligent systems that simplify complexity and address real-world global challenges.',
    icon: Sparkles,
  },
];

export function Timeline() {
  return (
    <section id="timeline" className="py-20 md:py-28 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="space-y-4 mb-16 text-center">
          <Badge variant="outline" className="border-foreground/20 text-xs px-3 py-1 font-semibold uppercase tracking-wider">
            Chronology
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Experience Timeline</h2>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            A chronological mapping of my growth, projects, academic milestones, and engineering focus over the years.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line helper */}
          <div className="absolute left-4 sm:left-1/2 top-0 h-full w-[1px] bg-border -translate-x-1/2" />

          <div className="space-y-12">
            {timelineData.map((event, index) => {
              const Icon = event.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background shadow-xs">
                    <Icon className="h-4.5 w-4.5 text-foreground" />
                  </div>

                  {/* Spacer or Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.5 }}
                      className="p-6 rounded-xl border border-border bg-card hover:border-foreground/10 transition-colors shadow-xs"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                          {event.year}
                        </span>
                        <Calendar className="h-4 w-4 text-muted-foreground/60" />
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-1">
                        {event.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {event.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Empty space for opposite side on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

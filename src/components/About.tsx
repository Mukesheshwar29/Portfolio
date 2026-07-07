'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Cpu, Database, Eye, Globe, Layers, MessageSquare, Terminal } from 'lucide-react';

const interests = [
  { icon: Brain, label: 'AI Engineering' },
  { icon: Cpu, label: 'Machine Learning' },
  { icon: Layers, label: 'Deep Learning' },
  { icon: MessageSquare, label: 'NLP' },
  { icon: Eye, label: 'Computer Vision' },
  { icon: Terminal, label: 'Generative AI' },
  { icon: Globe, label: 'Full Stack Development' },
  { icon: Database, label: 'Open Source' },
];

export function About() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Left Side: Illustration / Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative aspect-square w-full max-w-[360px] md:max-w-[400px] overflow-hidden rounded-2xl border border-border bg-secondary p-8 flex flex-col justify-between group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--border)_1.5px,transparent_1.5px)] bg-[size:24px_24px] opacity-40 group-hover:scale-105 transition-transform duration-500" />
              
              {/* Dynamic neural net drawing */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full opacity-60 text-foreground"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              >
                {/* Node Lines */}
                <line x1="20" y1="20" x2="50" y2="40" strokeDasharray="2 2" className="animate-pulse" />
                <line x1="20" y1="50" x2="50" y2="40" />
                <line x1="20" y1="80" x2="50" y2="40" strokeDasharray="1 1" />
                <line x1="20" y1="50" x2="50" y2="70" />
                <line x1="20" y1="80" x2="50" y2="70" />
                
                <line x1="50" y1="40" x2="80" y2="30" />
                <line x1="50" y1="40" x2="80" y2="60" />
                <line x1="50" y1="70" x2="80" y2="60" strokeDasharray="2 2" />

                {/* Nodes */}
                <circle cx="20" cy="20" r="3" className="fill-background stroke-foreground" strokeWidth="1" />
                <circle cx="20" cy="50" r="3" className="fill-background stroke-foreground" strokeWidth="1" />
                <circle cx="20" cy="80" r="3" className="fill-background stroke-foreground" strokeWidth="1" />
                
                <circle cx="50" cy="40" r="4" className="fill-foreground stroke-foreground" />
                <circle cx="50" cy="70" r="4" className="fill-background stroke-foreground" strokeWidth="1" />

                <circle cx="80" cy="30" r="3" className="fill-background stroke-foreground" strokeWidth="1" />
                <circle cx="80" cy="60" r="3" className="fill-background stroke-foreground" strokeWidth="1" />
              </svg>

              <div className="z-10 bg-background/80 backdrop-blur-xs border border-border p-4 rounded-xl shadow-xs self-start text-xs font-mono">
                $ init mukesh-kannan
              </div>
              <div className="z-10 bg-background/80 backdrop-blur-xs border border-border p-4 rounded-xl shadow-xs self-end text-xs font-mono">
                status: active_learning
              </div>
            </div>
          </motion.div>

          {/* Right Side: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                Welcome to my world of innovation and intelligence.
              </h2>
              <div className="h-0.5 w-16 bg-foreground" />
            </div>

            <div className="space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                I am Mukesh Kannan, a passionate Artificial Intelligence and Data Science undergraduate. 
                My focus centers on solving complex, real-world challenges through systematic research, 
                high-quality software engineering, and the deployment of intelligent frameworks.
              </p>
              <p>
                I find deep fulfillment in bridging the gap between theoretical machine learning research 
                and production-ready consumer applications, maintaining an emphasis on system modularity, 
                performance optimization, and clean architectural design.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Education</h3>
              <div className="grid gap-3">
                <div className="p-4 rounded-lg border border-border bg-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">B.Tech — AI & Data Science</div>
                      <div className="text-xs text-muted-foreground">Sri Eshwar College of Engineering • CGPA: 7.41</div>
                    </div>
                    <div className="text-xs text-muted-foreground">2024 - 2028</div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-border bg-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">HSC</div>
                      <div className="text-xs text-muted-foreground">Vivekam Sr Sec School • 67%</div>
                    </div>
                    <div className="text-xs text-muted-foreground">2023 - 2024</div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-border bg-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold">SSLC</div>
                      <div className="text-xs text-muted-foreground">Vivekam Sr Sec School • 81%</div>
                    </div>
                    <div className="text-xs text-muted-foreground">2021 - 2022</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Core Domains of Interest
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {interests.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-2.5 p-3 rounded-lg border border-border bg-card hover:bg-secondary/40 transition-colors"
                    >
                      <Icon className="h-4.5 w-4.5 text-foreground shrink-0" />
                      <span className="text-xs font-medium text-foreground">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4">
              <Button onClick={scrollToContact} variant="outline" className="gap-2">
                Get In Touch <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

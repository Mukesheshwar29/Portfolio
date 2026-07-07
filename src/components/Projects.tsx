'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  github: string;
  demo: string;
}

const projects: Project[] = [
  {
    title: 'FloatChat — AI Conversational Ocean Platform',
    description: 'Full-stack platform integrating real-time Indian Ocean ARGO float data with an AI conversational interface for marine data analysis.',
    problem: 'Oceanographic data is complex and not readily accessible for conversational queries by domain experts or the public.',
    solution: 'Aggregates ARGO float data, stores it in a serverless DB, and exposes a chat-style interface backed by an LLM for intelligent marine insights.',
    features: ['Real-time ARGO float ingestion', 'Conversational querying', 'Mobile + web interface', 'Data visualization dashboards'],
    tech: ['FastAPI', 'React', 'React Native', 'Neon DB', 'Llama 3.1'],
    github: 'https://github.com',
    demo: '#',
  },
  {
    title: 'AI-Based Code Review & Auto-suggestion Tool',
    description: 'Tool leveraging AI/NLP to automate code reviews, detect errors, enforce standards, and provide refactor suggestions.',
    problem: 'Manual reviews are time-consuming and inconsistent across teams, causing delays and missed issues.',
    solution: 'Integrates with IDEs and CI/CD pipelines to surface automated suggestions and highlight potential security or style issues.',
    features: ['IDE integration', 'CI/CD hooks', 'Automated security checks', 'Refactor suggestions'],
    tech: ['Python', 'NLP', 'CI/CD', 'VSCode Extensions'],
    github: 'https://github.com',
    demo: '#',
  },
  {
    title: 'Financial Decision Support System',
    description: 'A web application helping middle-class families analyze monthly finances and receive personalized recommendations.',
    problem: 'Many households lack easy tools to quantify monthly financial health and detect overspending patterns.',
    solution: 'Users enter income/expenses; the system computes expense ratios, monthly balance, and risk scores to provide simple recommendations.',
    features: ['Expense ratio calculation', 'Risk-scoring engine', 'Personalized recommendations', 'Persistent user profiles'],
    tech: ['React', 'FastAPI', 'PostgreSQL', 'Python'],
    github: 'https://github.com',
    demo: '#',
  },
  {
    title: 'EduShield — Cyber Threat Intelligence & Risk Analytics',
    description: 'AI-powered platform classifying phishing, malware, spam, and defacement attacks and producing automated incident reports.',
    problem: 'Organizations need automated threat detection and reporting to respond quickly to security incidents.',
    solution: 'Combines ML classification with behavioral risk analytics and real-time alerts to enable proactive monitoring.',
    features: ['Threat classification', 'Behavioral risk analytics', 'Real-time email alerts', 'AI-generated incident reports'],
    tech: ['Python', 'Scikit-Learn', 'Security Analytics', 'Email Integrations'],
    github: 'https://github.com',
    demo: '#',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="space-y-4 mb-16">
          <Badge variant="outline" className="border-foreground/20 text-xs px-3 py-1 font-semibold uppercase tracking-wider">
            Selected Works
          </Badge>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Engineering Projects</h2>
              <p className="text-muted-foreground mt-2 max-w-xl">
                A selection of applications demonstrating backend scaling, computer vision integration, geospatial analysis, and generative AI.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground shrink-0 border border-border bg-secondary/50 rounded-lg p-3">
              <Code2 className="h-4.5 w-4.5 text-foreground" />
              <span>Verified Clean Architecture</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex"
            >
              <Card className="flex flex-col border border-border/80 bg-card hover:border-foreground/30 transition-all duration-300 w-full rounded-2xl overflow-hidden group">
                <CardHeader className="border-b border-border/40 pb-5">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-sm mt-1 text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-6 flex-grow space-y-5">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">The Problem</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{project.problem}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">The Solution</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{project.solution}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">Key Features</h4>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 list-disc pl-4 text-xs text-muted-foreground">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx}>{feat}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] font-mono py-0.5 px-2">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="border-t border-border/40 pt-4 flex gap-4">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
                      <Github className="h-3.5 w-3.5" /> Source Code
                    </Button>
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="primary" size="sm" className="w-full gap-2 text-xs">
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Mail, Code, ArrowRight, Download, Brain, Box, RefreshCw, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const principles = [
  {
    icon: Brain,
    title: 'AI-Driven Thinking',
    desc: 'Using intelligence to simplify complexity.',
  },
  {
    icon: Box,
    title: 'Scalable Design',
    desc: 'Building systems that grow reliably.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Learning',
    desc: 'Adapting with evolving technology.',
  },
  {
    icon: ZoomIn,
    title: 'Research Mindset',
    desc: 'Exploring problems deeply before solutions.',
  },
];

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const fullName = 'Mukesh Kannan.';
  const [displayName, setDisplayName] = React.useState('');
  const [showCaret, setShowCaret] = React.useState(true);

  React.useEffect(() => {
    if (displayName.length < fullName.length) {
      const t = setTimeout(() => {
        setDisplayName(fullName.slice(0, displayName.length + 1));
      }, 100);
      return () => clearTimeout(t);
    }
  }, [displayName]);

  React.useEffect(() => {
    const iv = setInterval(() => setShowCaret((s) => !s), 500);
    return () => clearInterval(iv);
  }, []);

  // rotating subtitle typewriter
  const titles = [
    'AI Engineer who builds.',
    'Software Developer',
    'Full-stack Developer',
    'Researcher',
  ];
  const [titleIndex, setTitleIndex] = React.useState(0);
  const [subtitle, setSubtitle] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    let typingSpeed = isDeleting ? 40 : 100;
    const current = titles[titleIndex % titles.length];

    const t = setTimeout(() => {
      if (!isDeleting) {
        setSubtitle(current.slice(0, subtitle.length + 1));
        if (subtitle.length + 1 === current.length) {
          // pause before deleting
          setTimeout(() => setIsDeleting(true), 800);
        }
      } else {
        setSubtitle(current.slice(0, subtitle.length - 1));
        if (subtitle.length - 1 === 0) {
          setIsDeleting(false);
          setTitleIndex((i) => (i + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(t);
  }, [subtitle, isDeleting, titleIndex]);

  return (
    <section className="relative overflow-hidden py-20 md:py-32 lg:py-40 bg-background text-foreground">
      {/* Background visual detail */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-30" />
      
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* Left Side Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            <motion.div variants={itemVariants}>
              <Badge variant="outline" className="border-foreground/20 text-xs px-3 py-1 font-semibold uppercase tracking-wider">
                Let's Build the Future with AI
              </Badge>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl text-foreground">
                {displayName}
              </h1>
              <div className="flex flex-col items-start gap-2">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-muted-foreground">
                  {subtitle}
                  <span className="ml-1" style={{ opacity: showCaret ? 1 : 0 }}>|</span>
                </h2>
                <div className="pt-1">
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground border-border text-xs px-2.5 py-0.5">
                    B.Tech AI & Data Science Student
                  </Badge>
                </div>
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              I specialize in building AI-powered applications, intelligent systems, and scalable software solutions.
              My interests span artificial intelligence, machine learning, backend engineering, system design, and cloud-native technologies.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 w-full sm:w-auto">
              <Button
                variant="primary"
                className="w-full sm:w-auto gap-2"
                onClick={() => scrollToSection('#projects')}
              >
                View Projects <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => scrollToSection('#contact')}
              >
                Contact Me
              </Button>
              <a
                href="/Mukesh_Kannan_Resume.pdf"
                download="Mukesh_Kannan_Resume.pdf"
                className="w-full sm:w-auto"
              >
                <Button variant="secondary" className="w-full gap-2">
                  <Download className="h-4 w-4" /> Download Resume
                </Button>
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={itemVariants} className="flex items-center space-x-6 pt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LeetCode"
              >
                <Code className="h-6 w-6" />
              </a>
              <a
                href="mailto:mukeshkannan.t2024aids@sece.ac.in"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side Card: Principles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 50, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <Card className="border border-border/80 bg-card/60 backdrop-blur-xs">
              <CardHeader className="border-b border-border/60 pb-4">
                <CardTitle className="text-xl font-bold tracking-tight">
                  Engineering Principles
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 grid gap-6">
                {principles.map((p, idx) => {
                  const Icon = p.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary">
                        <Icon className="h-5 w-5 text-foreground" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-sm leading-none">{p.title}</h4>
                        <p className="text-xs text-muted-foreground leading-normal">{p.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

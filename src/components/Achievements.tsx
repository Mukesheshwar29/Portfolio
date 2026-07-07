'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, BookOpen, Users, Code, Compass } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Achievement {
  title: string;
  description: string;
  icon: React.ElementType;
}

const achievementsData: Achievement[] = [
  {
    title: "Winner — Creataton'24",
    description: "Winner of Creataton'24 (intra-college event)",
    icon: Sparkles,
  },
  {
    title: 'Runner-up — Freshathon25',
    description: 'Runner-up at Freshathon25 (intra-college event)',
    icon: Users,
  },
  {
    title: 'Runner-up — Freshwarite-25 (UI/UX)',
    description: 'Runner-up in UI/UX designing at Freshwarite-25 (intra-college event)',
    icon: Compass,
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-28 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="space-y-4 mb-16">
          <Badge variant="outline" className="border-foreground/20 text-xs px-3 py-1 font-semibold uppercase tracking-wider">
            Milestones
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Achievements & Professional Traits</h2>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Core capabilities and experiential highlights illustrating developer mindset, engineering focus, and competitive drive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="h-full border border-border/80 bg-card/60 hover:border-foreground/20 transition-all duration-300">
                  <CardHeader className="flex flex-row items-center gap-3 border-b border-border/40 pb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <CardTitle className="text-base font-bold tracking-tight">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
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

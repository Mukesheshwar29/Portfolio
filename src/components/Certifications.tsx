'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Certification {
  domain: string;
  name: string;
  provider: string;
  date: string;
  credentialUrl: string;
}

const certifications: Certification[] = [
  {
    domain: 'C Programming',
    name: 'Introduction to C',
    provider: 'Sololearn',
    date: '2025',
    credentialUrl: '#',
  },
  {
    domain: 'C Programming',
    name: 'C Programming Basics: Kick Start your programming career',
    provider: 'Sololearn',
    date: '2025',
    credentialUrl: '#',
  },
  {
    domain: 'Java',
    name: 'Oracle Java Foundations',
    provider: 'Oracle MyLearn',
    date: '2026',
    credentialUrl: '#',
  },
  {
    domain: 'UX Design',
    name: 'UX Design Introduction Job Simulation (LLYODS Banking Groups)',
    provider: 'Forage',
    date: '2026',
    credentialUrl: '#',
  },
  {
    domain: 'Generative AI',
    name: 'Introduction to Generative AI',
    provider: 'IBM SkillsBuild',
    date: '2026',
    credentialUrl: '#',
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="space-y-4 mb-16">
          <Badge variant="outline" className="border-foreground/20 text-xs px-3 py-1 font-semibold uppercase tracking-wider">
            Verified Credentials
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Professional Certifications</h2>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Industry credentials verifying technical competency in artificial intelligence, model training, and distributed systems architecture.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full overflow-hidden rounded-xl border border-border bg-card"
        >
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-border bg-secondary/50 font-medium text-foreground">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Domain</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Certification</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Provider</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Issue Date</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Credential</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {certifications.map((cert, index) => (
                  <tr key={index} className="hover:bg-secondary/20 transition-colors">
                    <td className="whitespace-nowrap px-6 py-4 font-medium">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-foreground/75" />
                        <span>{cert.domain}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-foreground font-semibold">{cert.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{cert.provider}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{cert.date}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        Verify <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

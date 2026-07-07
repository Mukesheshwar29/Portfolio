'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Network, Database, Workflow, Map, Eye, Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ResearchTopic {
  title: string;
  icon: React.ElementType;
  description: string;
  focus: string[];
  objective: string;
}

const researchTopics: ResearchTopic[] = [
  {
    title: 'Generative AI',
    icon: Network,
    description: 'Investigating transformer architectures, fine-tuning methodologies (LoRA, QLoRA), and structured output decoding constraints.',
    focus: ['LLM Alignment', 'Parameter-Efficient Fine-Tuning', 'Quantization Protocols'],
    objective: 'To develop customized generative frameworks capable of high-fidelity reasoning inside domain-specific workflows.',
  },
  {
    title: 'Retrieval Augmented Generation',
    icon: Database,
    description: 'Enhancing retrieval-based context injection into large language models to minimize hallucination risks and boost factual correctness.',
    focus: ['Hybrid Vector Search', 'Re-ranking Algorithms', 'Dynamic Chunking Models'],
    objective: 'Building low-latency pipelines that process unstructured databases and retrieve semantic context accurately.',
  },
  {
    title: 'Agentic AI',
    icon: Workflow,
    description: 'Designing autonomous multi-agent systems featuring state machines, self-reflection loops, and tool execution engines.',
    focus: ['Hierarchical Agent Swarms', 'Plan-and-Solve Strategies', 'Tool Calling Frameworks'],
    objective: 'Developing workflows where collaborative agents autonomously break down complex objectives into validated subtasks.',
  },
  {
    title: 'Geospatial AI',
    icon: Map,
    description: 'Fusing satellite telemetry and vector maps with deep learning architectures to build predictive models for environmental hazards.',
    focus: ['Raster Analytics', 'Semantic Land Classification', 'Spatial Indexing (H3/S2)'],
    objective: 'Providing high-resolution hazard predictions (e.g., flood susceptibility mapping) using satellite image inference.',
  },
  {
    title: 'Computer Vision',
    icon: Eye,
    description: 'Training and deploying convolutional networks and vision transformers for object detection, segmentation, and classification tasks.',
    focus: ['Object Detection (YOLO/R-CNN)', 'Image Segmentation', 'Edge Device Deployment'],
    objective: 'Creating real-time image analysis models for critical infrastructure monitoring and agronomy applications.',
  },
  {
    title: 'MLOps & Orchestration',
    icon: Settings,
    description: 'Automating the lifecycle of model training, evaluation registry, containerization, and blue-green API deployments.',
    focus: ['Inference Optimization', 'Model Versioning & Tracking', 'CI/CD Pipelines'],
    objective: 'Bridging experimental machine learning research with robust, automated, and observable production hosting.',
  },
];

export function Research() {
  return (
    <section id="research" className="py-20 md:py-28 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="space-y-4 mb-16">
          <Badge variant="outline" className="border-foreground/20 text-xs px-3 py-1 font-semibold uppercase tracking-wider">
            Research & Development
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Research & Learning Journey</h2>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Exploring advanced abstractions in machine learning, stateful AI agents, and geospatial raster inference to solve practical problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {researchTopics.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex"
              >
                <Card className="flex flex-col border border-border/80 bg-card hover:border-foreground/20 transition-all duration-300 w-full">
                  <CardHeader className="flex flex-row items-start gap-4 border-b border-border/40 pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-base font-bold tracking-tight">{topic.title}</CardTitle>
                      <CardDescription className="text-xs">Research Domain</CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-6 flex-grow space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {topic.description}
                    </p>

                    <div className="space-y-1.5">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground">Core Focus Area</h4>
                      <div className="flex flex-wrap gap-1">
                        {topic.focus.map((item) => (
                          <Badge key={item} variant="secondary" className="bg-secondary text-secondary-foreground text-[9px] font-mono py-0.5 px-2">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 border-t border-border/40 pt-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground">Objective</h4>
                      <p className="text-[11px] text-muted-foreground leading-relaxed italic">
                        "{topic.objective}"
                      </p>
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

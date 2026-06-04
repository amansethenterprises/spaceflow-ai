/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, Palette, Zap, CheckCircle2, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface WorkflowStep {
  number: string;
  title: string;
  body: string;
  icon: React.ReactNode;
  illustrationUrl: string;
  illustrationAlt: string;
  badge: string;
}

const STEPS: WorkflowStep[] = [
  {
    number: "01",
    badge: "INPUT PHASE",
    title: "Upload Your Space",
    body: "Upload a photo of an empty room, snap a photo on your phone, or drag in a basic 2D CAD blueprint or napkin sketch. Our visual engine immediately catalogs the room's geometry, ceiling height, and scale.",
    icon: <Camera className="w-5 h-5" />,
    illustrationUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    illustrationAlt: "Uploading standard messy empty room with structural outline overlays"
  },
  {
    number: "02",
    badge: "CURATION PHASE",
    title: "Select Your Style",
    body: "Browse through our expansive library of over 80+ curated luxury styles - from warm wooden Japandi and sleek Parisienne loft, to brutalist concrete, Art Deco, or custom natural text prompts.",
    icon: <Palette className="w-5 h-5" />,
    illustrationUrl: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800",
    illustrationAlt: "Picking design style thumbnails"
  },
  {
    number: "03",
    badge: "GENERATION PHASE",
    title: "Generate in Seconds",
    body: "Our high-latency server grid spins up dedicated Raytracing nodes to return an ultra-realistic 4K render in less than 60 seconds. Shadows, skyboxes, and light leakage are calculated mathematically.",
    icon: <Zap className="w-5 h-5" />,
    illustrationUrl: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800",
    illustrationAlt: "A high-res rendering with sunset glow"
  },
  {
    number: "04",
    badge: "REFINEMENT",
    title: "Edit & Refine",
    body: "Use SpaceFlow's state-of-the-art Generative Fill & Inpainting brush. Highlight custom items to replace, choose custom materials for individual walls, or swap out a sofa with an identical real manufacturer model.",
    icon: <SlidersHorizontal className="w-5 h-5" />,
    illustrationUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    illustrationAlt: "Replacing specific items like a coffee table on screen with smart brush"
  }
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div id="how-it-works-section" className="space-y-16">
      
      {/* Header block with horizontal split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-white/5 pb-10">
        <div className="md:col-span-7 space-y-4">
          <span className="text-xs font-extrabold tracking-widest text-[#FF7A59] uppercase flex items-center gap-1.5">
            ✦ WORKFLOW
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            From photo to perfect design <br className="hidden md:inline" />in three simple steps.
          </h2>
        </div>
        <div className="md:col-span-5 space-y-6 md:pt-8">
          <p className="text-sm md:text-base text-text-muted leading-relaxed">
            SpaceFlow AI removes the friction, rendering queues, and bloated costs of traditional CAD setups. Our server-side neural architecture transforms architectural drafts and photos into professional mockups on the fly.
          </p>
          <div>
            <a
              href="#interactive-studio"
              className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white border border-white/10 hover:shadow-lg transition-all"
            >
              <span>Try Interactive Workspace</span>
              <ArrowUpRight className="w-4 h-4 text-luxury-gold" />
            </a>
          </div>
        </div>
      </div>

      {/* Expanding pillars - Desktop flex layout, mobile rows */}
      <div className="flex flex-col md:flex-row gap-5 items-stretch min-h-[460px]">
        {STEPS.map((step, idx) => {
          const isActive = idx === activeStep;
          return (
            <div
              key={step.number}
              onMouseEnter={() => setActiveStep(idx)}
              className={`relative rounded-3xl overflow-hidden border transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'flex-[2.5] bg-gradient-to-b from-[#101936] to-[#0A1023] border-[#6D5EF8]/30 shadow-[0_8px_40px_rgba(109,94,248,0.15)] p-8'
                  : 'flex-[1] bg-white/[0.02] hover:bg-white/[0.04] border-white/5 p-6 hover:border-white/10'
              }`}
            >
              {/* Illustration backdrop representing step in action */}
              {isActive && (
                <div className="absolute inset-0 opacity-10 -z-10 bg-cover bg-center transition-opacity" style={{ backgroundImage: `url(${step.illustrationUrl})` }} />
              )}

              {/* Top Row: step counter and pill */}
              <div className="flex justify-between items-center">
                <span className={`text-4xl font-black font-mono tracking-tighter ${isActive ? 'text-primary' : 'text-gray-700'}`}>
                  {step.number}
                </span>
                
                <div className={`p-2 rounded-xl border ${isActive ? 'bg-primary/20 border-primary/40 text-primary' : 'bg-white/5 border-white/5 text-gray-400'}`}>
                  {step.icon}
                </div>
              </div>

              {/* Main information content area */}
              <div className="space-y-4 mt-8">
                {isActive && (
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF8ECF] font-mono block">
                    ✦ {step.badge}
                  </span>
                )}
                
                <h3 className={`font-bold tracking-tight ${isActive ? 'text-xl md:text-2xl text-white' : 'text-base text-gray-300'}`}>
                  {step.title}
                </h3>

                {/* Body and sub items (expanded only) */}
                {isActive ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-5"
                  >
                    <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                      {step.body}
                    </p>
                    
                    {/* Micro benefits loop */}
                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 border-t border-white/5 text-[11px] font-mono text-gray-400">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Lossless Geometry
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Auto Materials
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <p className="text-[11px] text-gray-500 line-clamp-2 md:block hidden">
                    {step.body}
                  </p>
                )}
              </div>

              {/* Inactive prompt indicator */}
              {!isActive && (
                <div className="text-[10px] text-primary font-bold uppercase tracking-widest mt-4 flex items-center gap-1 md:opacity-0 group-hover:opacity-100 transition-opacity">
                  Expand Step ↗
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}

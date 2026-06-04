/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, Zap, Image, Paintbrush, Compass, Sliders, CheckCircle2, ChevronRight, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Sofa color options for the smart object editing bento demo
const SOFA_COLOR_PALETTES = [
  { id: 'cream', name: 'Alabaster Bouclé', text: 'text-amber-100', color: 'bg-[#F2EFE9]', hoverBg: 'hover:bg-[#F2EFE9]', border: 'border-[#F2EFE9]', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800' },
  { id: 'charcoal', name: 'Parisian Charcoal Velvet', text: 'text-gray-400', color: 'bg-[#333333]', hoverBg: 'hover:bg-[#333333]', border: 'border-[#333333]', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800' },
  { id: 'emerald', name: 'Bordeaux Forest Velvet', text: 'text-emerald-300', color: 'bg-[#1e3d2f]', hoverBg: 'hover:bg-[#1e3d2f]', border: 'border-[#1e3d2f]', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800' },
  { id: 'gold', name: 'Tuscan Amber Linen', text: 'text-amber-500', color: 'bg-[#d19c3c]', hoverBg: 'hover:bg-[#d19c3c]', border: 'border-[#d19c3c]', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800' }
];

export default function BentoFeatures() {
  const [sofaColor, setSofaColor] = useState(SOFA_COLOR_PALETTES[0]);
  const [selectedWorkflow, setSelectedWorkflow] = useState<'designer' | 'realtor' | 'architect' | 'homeowner'>('designer');

  const workflows = {
    designer: {
      title: "Built For Interior Designers",
      desc: "Instantly create pitch-ready presentations and mood boards. Swap materials and styles immediately during live client meetings without re-rendering delays.",
      bullet: "Generate initial concepts in under 60s"
    },
    realtor: {
      title: "Built For Modern Real Estate Agents",
      desc: "Turn empty, dry listings into premium styled properties with high conversion Japandi or modern styles. Upload photo to MLS instantly and increase sell speeds by 50%.",
      bullet: "Stage vacant listings in high-res"
    },
    architect: {
      title: "Built For Architects & Drafters",
      desc: "Transform structural CAD sketch vectors, hand-sketched blueprints, or structural wireframe drawings into beautiful, realistic 3D room environments.",
      bullet: "Turn sketches to photoreal renders"
    },
    homeowner: {
      title: "Built For Visionary Homeowners",
      desc: "Visualize your home remodel, kitchen upgrade, or living room reconfiguration before buying expensive items. Find the exact matching aesthetic effortlessly.",
      bullet: "Avoid costly purchasing mistakes"
    }
  };

  return (
    <div id="bento-features-section" className="space-y-16">
      
      {/* Titles Block */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-extrabold tracking-widest text-[#A855F7] font-mono">
          ✦ UNCOMPROMISED ARCHITECTURE
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Powerful Features, <br />
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Zero Learning Curve</span>
        </h2>
        <p className="text-sm md:text-base text-text-muted">
          A full-scale architectural and staging toolkit crammed into an intuitive cloud editor that runs server-side on extreme clusters. No CAD background required.
        </p>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Card 1: 80+ Styles (md:col-span-4) */}
        <div className="md:col-span-4 p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          <div className="space-y-6">
            <span className="text-5xl font-black text-primary font-mono tracking-tighter">80+</span>
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Compass className="w-5 h-5 text-primary" /> Curated Luxury Styles
              </h4>
              <p className="text-xs text-text-muted leading-relaxed">
                From organic wooden Japandi and rustic modern Farmhouse to sleek Brutalist and high-end Art Deco, access an ever-growing library of styles.
              </p>
            </div>
          </div>
          {/* Style pills visual */}
          <div className="grid grid-cols-2 gap-2 pt-6">
            {['Japandi', 'Parisian', 'Farmhouse', 'Brutalist'].map((st) => (
              <span key={st} className="bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg text-[10px] text-center text-gray-300 font-mono tracking-wide group-hover:bg-white/10 transition-colors">
                ✦ {st}
              </span>
            ))}
          </div>
        </div>

        {/* Card 2: Lightning Fast Rendering (md:col-span-4) */}
        <div className="md:col-span-4 p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-secondary/15 rounded-2xl border border-secondary/30 text-secondary">
                <Zap className="w-6 h-6 fill-secondary" />
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full border border-emerald-400/20">
                ACTIVE CODES
              </span>
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-white tracking-tight">Lightning Fast Rendering</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Stop waiting hours on bulky desktop rendering engines. Generate stunning photorealistic room layouts in less than 60 seconds.
              </p>
            </div>
          </div>
          {/* Animated performance slider representing render speed */}
          <div className="pt-6 space-y-1.5 font-mono">
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>CLOUD DISPATCH</span>
              <span className="text-[#FF8ECF]">98.4% EFFICIENCY</span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="w-4/5 h-full bg-gradient-to-r from-[#6D5EF8] to-secondary rounded-full" />
            </div>
            <span className="text-[10px] text-gray-400 block pt-1 uppercase font-bold text-[#FF8ECF]">⚡ SUB 5S RENDERS PRE-FETCHED</span>
          </div>
        </div>

        {/* Card 3: 4K HD Output (md:col-span-4) */}
        <div className="md:col-span-4 p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group relative lg:overflow-hidden">
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 text-primary">
                <Image className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold font-mono text-luxury-gold bg-luxury-gold/10 px-2.5 py-1 rounded-full border border-luxury-gold/20">
                4K UHD
              </span>
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-white tracking-tight">Client-Ready 4K Output</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Export ultra-high-resolution visuals instantly. Razor sharp textures and color mappings, perfect for high-converting MLS listings or printed portfolios.
              </p>
            </div>
          </div>
          {/* Zoom circle mock illustration */}
          <div className="pt-6 flex justify-center">
            <div className="relative w-full max-w-[160px] h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-mono text-[10px] text-gray-300">
              <span className="text-emerald-400 font-bold px-1.5 mr-1 bg-emerald-400/10 rounded">300 DPI</span> Lossless PNG Export
            </div>
          </div>
        </div>

        {/* Card 4: Smart Object Editing (md:col-span-7) */}
        <div className="md:col-span-7 p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all grid grid-cols-1 sm:grid-cols-12 gap-6 items-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-44 h-44 bg-pink-glow/5 rounded-full blur-3xl" />
          
          {/* Copy - span 6 */}
          <div className="sm:col-span-6 space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold uppercase tracking-wider text-[#FF7A59]">
                <Paintbrush className="w-3 h-3 text-[#FF7A59]" /> Smart Mask Tool
              </div>
              <h4 className="text-xl font-bold text-white tracking-tight leading-snug">
                Precision Smart Inpainting
              </h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Highlight custom items to erase, swap materials, or replace individual furniture with a smart brush brush. Change couches, coffee tables, and light frames on the fly.
              </p>
            </div>

            {/* Sofa Swatch Selection Container */}
            <div className="space-y-2 pt-2 sm:pt-4">
              <span className="text-[10px] text-gray-400 font-bold tracking-wider uppercase font-mono block">
                Swatch: {sofaColor.name}
              </span>
              <div className="flex gap-2">
                {SOFA_COLOR_PALETTES.map((pt) => {
                  const isActive = pt.id === sofaColor.id;
                  return (
                    <button
                      key={pt.id}
                      onClick={() => setSofaColor(pt)}
                      className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${pt.color} ${
                        isActive ? 'border-primary scale-110' : 'border-transparent'
                      }`}
                      title={pt.name}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Visualization image - span 6 */}
          <div className="sm:col-span-6 h-48 sm:h-full min-h-[160px] rounded-2xl overflow-hidden relative border border-white/10 flex items-center justify-center">
            {/* Background representation of sofa styled with zoom mask */}
            <img
              src={sofaColor.img}
              alt="Sofa render inpainter"
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Hover overlay masking box */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-4">
              <div className="bg-black/60 backdrop-blur-md border border-white/20 p-2.5 rounded-xl space-y-1">
                <span className="text-[9px] uppercase font-bold tracking-wider text-primary block">✦ Smart Replacement</span>
                <span className="text-[10px] text-white block truncate">Replace with: <span className={`${sofaColor.text} font-bold`}>{sofaColor.name}</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 5: Persona Toggles / Workflow (md:col-span-5) */}
        <div className="md:col-span-5 p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between relative overflow-hidden group">
          <div className="space-y-5">
            <span className="text-xs uppercase font-extrabold tracking-widest text-secondary font-mono block">
              ✦ Built For Every Workflow
            </span>

            {/* Persona Switcher pills */}
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
              {(Object.keys(workflows) as Array<keyof typeof workflows>).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedWorkflow(key)}
                  className={`px-3 py-1.5 rounded-lg font-semibold tracking-wide capitalize transition-colors ${
                    selectedWorkflow === key
                      ? 'bg-secondary text-white shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>

            {/* Dynamic workflow information box */}
            <div className="space-y-3 min-h-[140px] pt-4">
              <h5 className="text-base font-bold text-white flex items-center gap-2">
                <User className="w-4 h-4 text-secondary" />
                {workflows[selectedWorkflow].title}
              </h5>
              <p className="text-xs text-text-muted leading-relaxed">
                {workflows[selectedWorkflow].desc}
              </p>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-400/5 px-2 py-1 rounded border border-emerald-400/10">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {workflows[selectedWorkflow].bullet}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
            <span>Adaptive workspace scaling</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>

      </div>

    </div>
  );
}

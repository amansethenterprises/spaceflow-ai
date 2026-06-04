/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { LayoutGrid, RefreshCw, PenTool, Flame, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TransformationTab } from '../types';

const TABS: TransformationTab[] = [
  {
    id: 'staging',
    label: 'Virtual Staging',
    title: 'Instant Virtual Staging (Built for Realtors)',
    description: 'Instantly furnish completely empty rooms. Change bare concrete floors and sterile white walls into modern, high-end, cozy family Japadandi styled living properties that sell twice as fast.',
    before: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200',
    after: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=1200',
    beforeLabel: 'Vacant Space',
    afterLabel: 'Staged Japandi Living'
  },
  {
    id: 'redesign',
    label: 'Complete Redesign',
    title: 'Complete Redesign (For Homeowners & Designers)',
    description: 'Breathe new life into cluttered, outdated spaces. Reconfigure floor plans, replace worn cabinets, and update flooring material with architectural accuracy in modern Farmhouse or industrial styles.',
    before: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=1200',
    after: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200',
    beforeLabel: '1990s Worn Kitchen',
    afterLabel: 'Lux Modern Farmhouse'
  },
  {
    id: 'sketch',
    label: 'Sketch To Reality',
    title: 'Sketch to Photorealism (Built for Architects)',
    description: 'Convert simple black-and-white hand sketches, elevation vectors, CAD wireframe blueprints, or quick iPad doodles into stunning, textured, photorealistic 3D high-fidelity interior renders.',
    before: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1200',
    after: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200',
    beforeLabel: 'Hand-drawn Drafting Layout',
    afterLabel: 'Rich 4K Master Suite'
  },
  {
    id: 'lighting',
    label: 'Lighting & Mood',
    title: 'Atmospheric Lighting & Environment Simulation',
    description: 'Simulate beautiful sunset beams, volumetric golden hour mist, cozy fire hearths, and soft ambient recessed LED lighting to showcase any architecture project under ideal dramatic conditions.',
    before: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
    after: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200',
    beforeLabel: 'Dim Empty Shadows',
    afterLabel: 'Golden Hour Sunset Glow'
  }
];

export default function TransformationTabs() {
  const [activeTab, setActiveTab] = useState<string>('staging');
  const currentTab = TABS.find(t => t.id === activeTab) || TABS[0];

  const getIcon = (id: string) => {
    switch(id) {
      case 'staging': return <LayoutGrid className="w-4 h-4" />;
      case 'redesign': return <RefreshCw className="w-4 h-4" />;
      case 'sketch': return <PenTool className="w-4 h-4" />;
      case 'lighting': return <Flame className="w-4 h-4" />;
      default: return <LayoutGrid className="w-4 h-4" />;
    }
  };

  return (
    <div id="transformation-section" className="space-y-12">
      {/* Title block */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Total Room Transformation <br />
          <span className="bg-gradient-to-r from-primary via-pink-glow to-secondary bg-clip-text text-transparent">
            Powered By SpaceFlow AI
          </span>
        </h2>
        <p className="text-lg text-text-muted">
          From empty, uninspiring spaces to ready-to-list, fully furnished luxury homes. Experience what SpaceFlow can generate in less than 60 seconds.
        </p>
      </div>

      {/* Tabs navigation block */}
      <div className="flex flex-wrap justify-center gap-2.5 p-1.5 rounded-2xl bg-white/5 border border-white/10 max-w-2xl mx-auto">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-4 md:px-5 py-3 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-all ${
                isActive
                  ? 'bg-primary border border-white/20 text-white shadow-[0_4px_15px_rgba(109,94,248,0.4)]'
                  : 'bg-transparent text-gray-400 hover:text-white border border-transparent'
              }`}
            >
              {getIcon(tab.id)}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main interactive compartment */}
      <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl border border-white/5 p-6 md:p-10 select-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Info copy on left */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase font-extrabold tracking-widest text-primary font-mono flex items-center gap-1.5">
                  📁 Core Capability 0{TABS.findIndex(t => t.id === activeTab) + 1}
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug">
                  {currentTab.title}
                </h3>
              </div>
              <p className="text-sm md:text-base text-text-muted leading-relaxed">
                {currentTab.description}
              </p>

              <div className="pt-4 border-t border-white/5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center border border-emerald-500/30">
                    <span className="text-[10px] text-emerald-400">✓</span>
                  </div>
                  <span className="text-xs font-semibold text-white">Full Perspective Perspective Matching</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center border border-emerald-500/30">
                    <span className="text-[10px] text-emerald-400">✓</span>
                  </div>
                  <span className="text-xs font-semibold text-white">Depth & Light Consistency Guardrails</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center border border-emerald-500/30">
                    <span className="text-[10px] text-emerald-400">✓</span>
                  </div>
                  <span className="text-xs font-semibold text-white">Export to 4K Print & Brochure Ready</span>
                </div>
              </div>

              <div className="pt-2">
                <a 
                  href="#pricing-section"
                  className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-secondary hover:text-pink-glow transition-colors group"
                >
                  <span>Select Plan to Start Staging</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Slider visual viewport on right */}
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImage={currentTab.before}
                afterImage={currentTab.after}
                beforeLabel={currentTab.beforeLabel}
                afterLabel={currentTab.afterLabel}
                className="w-full aspect-[4/3] max-h-[460px]"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

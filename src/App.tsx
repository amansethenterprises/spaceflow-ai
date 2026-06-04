/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import InteractiveStudio from './components/InteractiveStudio';
import TransformationTabs from './components/TransformationTabs';
import HowItWorks from './components/HowItWorks';
import BentoFeatures from './components/BentoFeatures';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import { Sparkles, TrendingUp, Cpu, Flame, CheckCircle, Smartphone, ArrowRight } from 'lucide-react';

export default function App() {
  return (
    <div id="spaceflow-app-container" className="min-h-screen text-white font-sans overflow-x-hidden relative bg-gradient-to-b from-[#050816] via-[#0A1023] to-[#161F3D] selection:bg-primary/35 selection:text-white pb-0">
      
      {/* Decorative Blur Background Mesh Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/2 right-1/10 w-96 h-96 bg-secondary/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '12s' }} />
      <div className="absolute top-3/4 left-5/10 w-96 h-96 bg-[#FF8ECF]/5 rounded-full blur-[125px] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '10s' }} />

      {/* 1. Frosted Navigation Header */}
      <Header />

      {/* 2. Massive Cinematic Sunset Villa Hero Section */}
      <section 
        id="hero-section" 
        className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 border-b border-white/5 overflow-hidden"
      >
        {/* Full-bleed Sunset Villa Background Photo */}
        <div className="absolute inset-0 z-0">
          <img
            id="hero-background-villa"
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1600"
            alt="Cinematic modern sunset villa background"
            aria-hidden="true"
            className="w-full h-full object-cover select-none pointer-events-none filter brightness-[0.35] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
          {/* Dark Glass Radial fog overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050816]/90 via-[#0A1023]/60 to-[#0A1023]" />
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,_var(--tw-gradient-stops)) from-transparent via-[#050816]/45 to-[#050816]/95" />
        </div>

        {/* Hero Interactive Split Content - responsive container */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* Left Hero Core Message Column (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left select-none">
            
            {/* Small badgified tag */}
            <div className="inline-flex items-center gap-1.5 p-1.5 pr-4 rounded-full bg-white/[0.05] border border-white/15 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-white">
              <span className="bg-gradient-to-b from-primary to-secondary text-[10px] px-2.5 py-1 rounded-full text-white font-extrabold animate-pulse">
                NEW RELEASE
              </span>
              <span className="text-[10px] text-gray-200 tracking-wider flex items-center gap-1 font-mono">
                ✦ AI-Powered Interior Design Studio
              </span>
            </div>

            {/* Giant Display Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.08] leading-tight">
                Photorealistic <br />
                <span className="bg-gradient-to-r from-[#6D5EF8] via-[#FF8ECF] to-[#FFC857] bg-clip-text text-transparent">
                  AI Interior Design
                </span>
              </h1>
              
              {/* Luxury Subheading */}
              <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Transform your home in seconds with AI-powered room redesign. Upload a photo and let SpaceFlow AI create beautiful, personalized interiors instantly.
              </p>
            </div>

            {/* Action CTA pair buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#interactive-playground"
                className="w-full sm:w-auto text-center px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs text-white shadow-[0_4px_30px_rgba(109,94,248,0.4)] bg-gradient-to-r from-primary via-secondary to-[#FF7A59] hover:translate-y-[-2px] transition-transform cursor-pointer"
              >
                Start Designing Free
              </a>
              <a
                href="#reviews-section"
                className="w-full sm:w-auto text-center px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs text-white border border-white/10 bg-white/[0.05] hover:bg-white/[0.1] backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <span>Watch Real Demos</span>
                <span className="text-luxury-gold">▶</span>
              </a>
            </div>

            {/* Premium authority Trust metrics */}
            <div className="pt-6 border-t border-white/5 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 text-[11px] font-mono font-bold tracking-wider text-gray-400 uppercase">
              <div className="flex items-center gap-1.5">
                <span className="text-luxury-gold text-sm">★</span>
                <span>10,000+ happy users</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-luxury-gold text-sm">★</span>
                <span>4.8/5 industry rating</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-secondary text-sm">⏱</span>
                <span>Rendered in &lt;60s</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual floating compartment cards Column (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-6 relative">
            
            {/* Visual Backplane holding cards (Before-after preview slider) */}
            <div className="w-full max-w-[500px] bg-white/[0.01] border border-white/10 p-4 rounded-3xl backdrop-blur-xl relative shadow-[0_20px_50px_rgba(0,0,0,0.6)] group">
              
              {/* Dynamic before/after demo */}
              <BeforeAfterSlider
                beforeImage="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800"
                afterImage="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800"
                beforeLabel="Original Empty Space"
                afterLabel="AI Furnished Masterpiece"
                className="w-full aspect-[4/3]"
              />

              {/* Floating Badge 1: Left floating styles Selector list */}
              <div className="absolute top-1/3 -left-8 md:-left-12 bg-black/75 backdrop-blur-md p-4 rounded-2xl border border-white/15 shadow-2xl space-y-2.5 max-w-[170px] select-none hover:translate-y-[-4px] transition-transform duration-300 pointer-events-auto z-20">
                <span className="text-[9px] uppercase font-bold text-primary font-mono tracking-widest block">✦ STYLE PRESETS</span>
                <span className="text-xs font-bold text-white block mt-1 leading-none">Limitless Curations</span>
                <div className="space-y-1 pt-1 text-[10px] text-gray-400 font-medium">
                  <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-400/5 px-1.5 py-0.5 rounded">
                    <span>✓ Japanese (Japandi)</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-1.5 py-0.5">
                    <span>• Modern Minimalist</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-1.5 py-0.5">
                    <span>• Farmhouse Rustic</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-1.5 py-0.5">
                    <span>• Coastal Beachside</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2: Right floating render success loader */}
              <div className="absolute bottom-6 -right-6 md:-right-10 bg-gradient-to-tr from-primary to-secondary p-3.5 rounded-2xl border border-white/20 shadow-2xl max-w-[180px] text-left hover:translate-y-[-4px] transition-transform duration-300 pointer-events-auto z-20 animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="flex items-center gap-2 text-white">
                  <div className="p-1 rounded bg-white/10 border border-white/20">
                    <TrendingUp className="w-3.5 h-3.5 text-luxury-gold" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider leading-none">Photo Upload → AI Render</span>
                </div>
                <p className="text-[10px] text-amber-100 mt-1.5 leading-normal">
                  Auto-corrected lighting arrays & materials injected.
                </p>
              </div>

              {/* Floating badge 3: Credits usage */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#050816]/90 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full shadow-lg text-[9px] font-mono text-[#FF8ECF] font-bold flex items-center gap-1.5 tracking-wider uppercase">
                <Cpu className="w-3.5 h-3.5 text-[#FF8ECF]" />
                <span>250 AI Staging Credits remaining</span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Brand Endorsement sliding logo ticker block representing design credentials */}
      <section id="endorsements-bar" className="py-10 bg-black/35 border-b border-white/5 select-none text-gray-500 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050816] to-transparent z-15" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050816] to-transparent z-15" />
        
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="text-[9px] text-gray-500 tracking-widest font-mono uppercase block">
            Endorsed by Top-Tier Real Estate Publications
          </span>
          {/* Scrolling visual titles */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 text-xs font-black tracking-widest uppercase text-gray-600">
            <span className="hover:text-gray-400 transition-colors">✦ JAPANDI LIVING</span>
            <span className="hover:text-gray-400 transition-colors">✦ AD PRO</span>
            <span className="hover:text-gray-400 transition-colors">✦ ARCHDAILY</span>
            <span className="hover:text-gray-400 transition-colors">✦ THE CUT</span>
            <span className="hover:text-gray-400 transition-colors">✦ DWELL</span>
          </div>
        </div>
      </section>

      {/* 3. Interactive AI Generation Studio Workspace (Playground) */}
      <section 
        id="interactive-playground" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/5"
      >
        <div className="text-center max-w-3xl mx-auto space-y-4 pb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-primary font-mono block">
            ✦ RENDER LABORATORY
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Immersive Staging Sandbox
          </h2>
          <p className="text-sm md:text-base text-text-muted">
            Select a template room below, pick a luxury material design style, and watch our neural clusters execute raytracing in real-time.
          </p>
        </div>

        <InteractiveStudio />
      </section>

      {/* 4. Transformation Tabbed Showroom Section */}
      <section 
        id="transformation-showroom" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/5"
      >
        <TransformationTabs />
      </section>

      {/* 5. How It Works - Expanding Pillars Workflow */}
      <section 
        id="how-it-works" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/5"
      >
        <HowItWorks />
      </section>

      {/* 6. Bento Grid Features Showcase */}
      <section 
        id="bento-features" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/5"
      >
        <BentoFeatures />
      </section>

      {/* 7. Social Proof: Testimonials + Video reviews + downloads */}
      <section 
        id="social-rating-reviews" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/5"
      >
        <SocialProof />
      </section>

      {/* 8. Monthly/Yearly Pricing subscription Cards */}
      <section 
        id="pricing-billing" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/5"
      >
        <Pricing />
      </section>

      {/* 9. Frequently Asked Accordion Panels */}
      <section 
        id="faq-accordion" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-white/5"
      >
        <FAQ />
      </section>

      {/* 10. Newsletter subscription widget */}
      <section 
        id="newsletter-signup" 
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <Newsletter />
      </section>

      {/* 11. SEO & Pinterest Focused 4-Column Footer */}
      <Footer />

    </div>
  );
}

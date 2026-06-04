/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Instagram, Twitter, Linkedin, Pin, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050816] border-t border-white/5 pt-16 pb-8 text-gray-400 text-xs text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main 4-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Column 1: Brand & Socials (md:col-span-4) */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center border border-white/20">
                <Sparkles className="w-4.5 h-4.5 text-luxury-gold fill-luxury-gold" />
              </div>
              <div>
                <span className="text-sm md:text-base font-black text-white tracking-widest uppercase">
                  SpaceFlow <span className="text-secondary italic font-extrabold normal-case font-extrabold">AI</span>
                </span>
              </div>
            </a>
            
            <p className="text-xs text-text-muted leading-relaxed max-w-sm">
              Empowering realtors, interior designers, architects, and homeowners to visualize, staging, and instantly transform coordinate physical properties with photorealistic AI layouts.
            </p>

            {/* Social Icons including crucial Pinterest */}
            <div className="flex gap-2.5 pt-2">
              <a 
                href="#" 
                className="w-8.5 h-8.5 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 flex items-center justify-center hover:text-white hover:bg-primary/5 transition-colors"
                aria-label="Instagram link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8.5 h-8.5 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 flex items-center justify-center hover:text-white hover:bg-primary/5 transition-colors"
                aria-label="X link"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8.5 h-8.5 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 flex items-center justify-center hover:text-white hover:bg-primary/5 transition-colors"
                aria-label="LinkedIn link"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8.5 h-8.5 rounded-lg bg-white/5 border border-white/5 hover:border-pink-glow/30 flex items-center justify-center hover:text-white hover:bg-secondary/5 transition-colors relative"
                aria-label="Pinterest link"
                title="Pinterest - #1 traffic for interior design"
              >
                <Pin className="w-4 h-4 text-[#FF8ECF] fill-[#FF8ECF]/20" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#FF8ECF] animate-ping" />
              </a>
            </div>
          </div>

          {/* Column 2: Solutions / SEO focus (md:col-span-3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white tracking-widest uppercase">Solutions</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#transformation-section" className="hover:text-primary transition-colors block">
                  AI Virtual Staging
                </a>
              </li>
              <li>
                <a href="#how-it-works-section" className="hover:text-primary transition-colors block">
                  AI Room Redesign
                </a>
              </li>
              <li>
                <a href="#transformation-section" className="hover:text-primary transition-colors block">
                  Sketch to Render
                </a>
              </li>
              <li>
                <a href="#bento-features-section" className="hover:text-primary transition-colors block">
                  Commercial & Office Design
                </a>
              </li>
              <li>
                <a href="#bento-features-section" className="hover:text-primary transition-colors block">
                  Browse Design Styles
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources (md:col-span-3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white tracking-widest uppercase">Resources</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#newsletter-section" className="hover:text-secondary transition-colors block">
                  Design Inspiration Blog
                </a>
              </li>
              <li>
                <a href="#reviews-section" className="hover:text-secondary transition-colors block">
                  Community Gallery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors block">
                  Help Center & Tutorials
                </a>
              </li>
              <li>
                <a href="#reviews-section" className="hover:text-secondary transition-colors block text-emerald-400">
                  Download Mobile (iOS)
                </a>
              </li>
              <li>
                <a href="#reviews-section" className="hover:text-secondary transition-colors block text-amber-300">
                  Download Mobile (Android)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company (md:col-span-2) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-extrabold text-white tracking-widest uppercase">Company</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="hover:text-white transition-colors block">
                  About Us
                </a>
              </li>
              <li>
                <a href="#pricing-section" className="hover:text-white transition-colors block">
                  Pricing & Plans
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors block">
                  Contact Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors block">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator line */}
        <div className="h-[1px] bg-white/5 w-full pt-4" />

        {/* Lower footer copyright text */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 font-mono">
          <span>
            © {currentYear} SpaceFlow AI, Inc. All rights reserved.
          </span>
          <span className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-secondary fill-secondary/20" /> on Earth for visual creators.
          </span>
        </div>

      </div>
    </footer>
  );
}

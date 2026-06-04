/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ArrowRight, Layers, Compass, HelpCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#050816]/70 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo Group */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center border border-white/20 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-luxury-gold fill-luxury-gold animate-pulse" />
            </div>
            <div>
              <span className="text-sm md:text-base font-black text-white tracking-widest uppercase">
                SpaceFlow <span className="bg-gradient-to-r from-[#FF8ECF] to-secondary bg-clip-text text-transparent italic normal-case font-extrabold tracking-normal">AI</span>
              </span>
              <span className="text-[9px] text-[#FF8ECF] font-mono tracking-widest block uppercase leading-none mt-0.5">
                AI Interior Design Studio
              </span>
            </div>
          </a>

          {/* Center Navigation Links - simple, clean, Framer-inspired */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 bg-white/[0.03] border border-white/5 rounded-full text-xs font-semibold text-gray-300">
            <a 
              href="#interactive-playground" 
              className="px-4 py-2 hover:text-white rounded-full transition-colors hover:bg-white/5 hover:border-white/10"
            >
              Generate
            </a>
            <a 
              href="#transformation-section" 
              className="px-4 py-2 hover:text-white rounded-full transition-colors hover:bg-white/5 hover:border-[#6D5EF8]/20"
            >
              Styles
            </a>
            <a 
              href="#bento-features-section" 
              className="px-4 py-2 hover:text-white rounded-full transition-colors hover:bg-white/5 hover:border-[#A855F7]/20"
            >
              My Designs
            </a>
            <a 
              href="#pricing-section" 
              className="px-4 py-2 hover:text-white rounded-full transition-colors hover:bg-white/5 hover:border-[#FF7A59]/20 font-bold text-[#FF8ECF]"
            >
              Pricing Plans
            </a>
          </nav>

          {/* Right hand assets profile credit indicators */}
          <div className="flex items-center gap-4">
            
            {/* Credit indicator badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300 font-bold">
              <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full" />
              <span>CO 250 AI Credits</span>
            </div>

            {/* Profile Avatar / CTA button */}
            <a 
              href="#pricing-section"
              className="relative group overflow-hidden px-4 md:px-5 py-2.5 rounded-full font-bold uppercase tracking-wider text-[10px] transition-transform text-white shrink-0 shadow-[0_0_15px_rgba(109,94,248,0.2)] bg-gradient-to-r from-primary to-secondary"
            >
              <span>Try Staging Now</span>
            </a>

            {/* Simulated mini avatar photo with gold border */}
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-luxury-gold/50 cursor-pointer hover:border-luxury-gold flex-shrink-0 sm:block hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                alt="User Profile"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}

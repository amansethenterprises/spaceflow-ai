/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, ArrowRight, ShieldCheck, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <div id="newsletter-section" className="relative overflow-hidden rounded-3xl bg-white/[0.02] border border-white/5 md:p-8">
      {/* Decorative gradient glow inside card background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF8ECF]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 md:p-10">
        
        {/* Left Side: Signup form compartment */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF8ECF] font-mono flex items-center gap-1.5">
              📁 Weekly Digest
            </span>
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Get the Latest <br className="hidden sm:inline" />
              AI Design Trends
            </h3>
            <p className="text-sm md:text-base text-text-muted leading-relaxed">
              Join 10,000+ designers, realtors, and homeowners receiving weekly interior design inspiration, prompt codes, style catalog updates, and early beta access.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl space-y-3"
              >
                <div className="flex items-center gap-2.5 text-emerald-400">
                  <BadgeCheck className="w-6 h-6 shrink-0 text-emerald-400 fill-emerald-500/25" />
                  <h4 className="text-sm md:text-base font-bold">You're in the Staging Club!</h4>
                </div>
                <p className="text-xs text-gray-300">
                  Subscription successful. We've queued your account for the next volume of design prompts and SpaceFlow AI updates. Stay inspired!
                </p>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === 'loading'}
                      className="w-full pl-11 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-primary/50 text-white placeholder-gray-500 text-sm focus:outline-none transition-all focus:ring-1 focus:ring-primary/20"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="py-4 px-6 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold tracking-wide hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <span>Subscribing...</span>
                    ) : (
                      <>
                        <span>Subscribe Now</span>
                        <ArrowRight className="w-4.5 h-4.5 text-luxury-gold" />
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                  <ShieldCheck className="w-4 h-4 text-gray-500" />
                  <span>No spam ever. Unsubscribe in single-click. Powered by SpaceFlow SafeNet.</span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Showcase visual asset */}
        <div className="lg:col-span-6 h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200"
            alt="Beautiful premium interior space transformed with AI lighting"
            className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Cover gradient */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent p-5 sm:p-7 flex flex-col justify-end text-left select-none">
            <span className="text-[10px] uppercase font-bold text-[#FF8ECF] font-mono tracking-wider">✦ Style volume 48</span>
            <h5 className="text-white text-sm font-bold">Parisienne Sunset Open Concept Loft</h5>
            <p className="text-[11px] text-gray-300 leading-normal line-clamp-1">
              Features organic oak, concrete stucco, integrated warmth rods, and high-aspect ceilings.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

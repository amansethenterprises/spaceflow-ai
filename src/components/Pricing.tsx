/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Info, Sparkles, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: "Starter",
      desc: "Perfect for personal home projects and quick room redesigns.",
      price: billingPeriod === 'monthly' ? 15 : 12,
      period: "/mo",
      billedYearlyCopy: "$144 billed annually",
      features: [
        "100 AI Generations per month",
        "80+ Interior Design Styles",
        "Standard High-Definition Output",
        "Basic Lighting & Weather Controls",
        "Email support response in 24h"
      ],
      buttonText: "Get Started Now",
      isPopular: false,
      glowColor: "group-hover:border-white/10"
    },
    {
      name: "Pro",
      desc: "For real estate agents and designers needing client-ready visuals.",
      price: billingPeriod === 'monthly' ? 39 : 31,
      period: "/mo",
      billedYearlyCopy: "$372 billed annually",
      features: [
        "Unlimited AI Generations",
        "4K Ultra-Realistic Output",
        "Virtual Staging (Furnish Empty Rooms)",
        "Precision Object Editing & Swapping",
        "Full Commercial Usage Rights",
        "Priority queue (render speeds <20s)",
        "Premium discord private access"
      ],
      buttonText: "Start Free Trial",
      isPopular: true,
      glowColor: "border-[#6D5EF8]/60 shadow-[0_0_30px_rgba(109,94,248,0.25)]"
    },
    {
      name: "Agency",
      desc: "For large teams, architecture firms, and bulk processing.",
      price: billingPeriod === 'monthly' ? 99 : 79,
      period: "/mo",
      billedYearlyCopy: "$948 billed annually",
      features: [
        "Everything in Pro, plus:",
        "5 Team Member Seats included",
        "API & Widget Integration Access",
        "Priority Fast-Track Rendering",
        "Dedicated Account Manager",
        "Custom style training modeling"
      ],
      buttonText: "Contact Sales",
      isPopular: false,
      glowColor: "group-hover:border-white/10"
    }
  ];

  return (
    <div id="pricing-section" className="space-y-16">
      
      {/* Block titles */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF7A59] font-mono flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-luxury-gold fill-luxury-gold" />
          Flexible & Transparent Pricing
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Choose Your Perfect Plan
        </h2>
        <p className="text-sm md:text-base text-text-muted">
          Scale your design workflow with premium plans built for hobbyists, professionals, and full agencies.
        </p>
      </div>

      {/* Monthly / Yearly Toggle */}
      <div className="flex justify-center items-center gap-4">
        <span className={`text-xs font-semibold ${billingPeriod === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
          Monthly Billing
        </span>

        {/* Toggle pill */}
        <button
          onClick={() => setBillingPeriod(p => p === 'monthly' ? 'yearly' : 'monthly')}
          className="relative w-14 h-8 bg-white/5 border border-white/10 rounded-full p-1 cursor-pointer transition-colors hover:border-white/20"
        >
          {/* Slider knob */}
          <div 
            className={`w-5.5 h-5.5 rounded-full bg-gradient-to-r from-primary to-secondary transition-all ${
              billingPeriod === 'yearly' ? 'translate-x-[22px]' : 'translate-x-0'
            }`} 
          />
        </button>

        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold ${billingPeriod === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
            Yearly Billing
          </span>
          {/* Discount badge */}
          <span className="bg-secondary/15 text-secondary border border-secondary/20 text-[10px] font-bold px-2 py-0.5 rounded-full animate-bounce">
            Save 20%
          </span>
        </div>
      </div>

      {/* Pricing cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`p-8 rounded-3xl bg-white/[0.02] border transition-all duration-300 flex flex-col justify-between group relative ${
              plan.isPopular 
                ? plan.glowColor 
                : 'border-white/5 hover:border-white/15 hover:shadow-[0_4px_30px_rgba(255,255,255,0.02)]'
            }`}
          >
            {/* Ambient gradients within cards */}
            {plan.isPopular && (
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl font-mono" />
            )}

            {/* Popular Pill badge */}
            {plan.isPopular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-white/20 shadow-md">
                ★ MOST POPULAR ★
              </span>
            )}

            {/* Top compartmental segment */}
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white tracking-tight">{plan.name}</h3>
                <p className="text-xs text-text-muted leading-relaxed leading-normal min-h-[40px]">
                  {plan.desc}
                </p>
              </div>

              {/* Dynamic Price Display */}
              <div className="pt-2">
                <div className="flex items-baseline text-white">
                  <span className="text-4xl md:text-5xl font-black font-mono tracking-tighter">
                    ${plan.price}
                  </span>
                  <span className="text-sm font-semibold text-gray-450 ml-1">
                    {plan.period}
                  </span>
                </div>
                {billingPeriod === 'yearly' && (
                  <span className="text-[10px] text-primary font-mono font-bold block mt-1 uppercase tracking-wide">
                    {plan.billedYearlyCopy}
                  </span>
                )}
              </div>

              {/* Action trigger Call To Action */}
              <div className="pt-2">
                <button
                  type="button"
                  className={`w-full py-3 px-4 rounded-xl font-bold tracking-wide transition-all text-xs uppercase ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_4px_25px_rgba(109,94,248,0.3)] hover:scale-[1.02] active:scale-[1.0]'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>

              {/* Separator line */}
              <div className="h-[1px] bg-white/5 w-full pt-2" />

              {/* Tier features spec list */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase font-mono block">
                  Included Features:
                </span>
                <ul className="space-y-3.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <div className="w-4 h-4 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mt-0.5 flex-shrink-0">
                        <Check className="w-2.5 h-2.5 text-primary" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom metadata tags */}
            <div className="pt-8 text-center text-[10px] text-gray-500 font-mono tracking-wide flex items-center justify-center gap-1.5 uppercase">
              <Info className="w-3.5 h-3.5 text-gray-500" /> Cancel anytime • Billed in USD
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

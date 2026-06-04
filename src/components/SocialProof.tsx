/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Star, Play, X, ShieldAlert, BadgeCheck, Smartphone, Landmark, Aperture } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TESTIMONIALS = [
  {
    id: 'priya',
    quote: "This app completely changed my workflow. I can virtually stage an empty property in minutes right from my phone. My listings are selling twice as fast!",
    author: "Priya S.",
    role: "Realtor & Home Stager",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 'raj',
    quote: "I couldn't visualize my kitchen remodel until I used this. I tried 10 different styles before hiring a contractor. It saved me thousands in design mistakes.",
    author: "Raj V.",
    role: "Homeowner & DIY Builder",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  }
];

const VIDEOS = [
  {
    id: 'vid1',
    title: "Virtual Staging an Empty Listing in 60s",
    duration: "1:05",
    thumbnail: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=400",
    embedUrl: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'vid2',
    title: "My Modern Farmhouse Kitchen Makeover",
    duration: "2:15",
    thumbnail: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=400",
    embedUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'vid3',
    title: "How I Create Client Mood Boards Instantly",
    duration: "1:45",
    thumbnail: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=400",
    embedUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'vid4',
    title: "From Rough Sketch to 4K Render",
    duration: "3:00",
    thumbnail: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400",
    embedUrl: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=800"
  }
];

export default function SocialProof() {
  const [selectedVideo, setSelectedVideo] = useState<typeof VIDEOS[0] | null>(null);

  return (
    <div id="reviews-section" className="space-y-16">
      
      {/* Header section with count */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF7A59] font-mono">
          ✦ GLOBAL COMMUNITY RATING
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Loved by Designers, Realtors, <br className="hidden md:inline" />and Homeowners
        </h2>
        <p className="text-sm md:text-base text-text-muted">
          Join 10,000+ professionals and homeowners transforming physical spaces effortlessly.
        </p>
      </div>

      {/* 3-Column Split content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Aspect: Written Testimonials (lg:col-span-4) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-bold font-mono text-[#FF8ECF] tracking-wide uppercase">
              // SCANNABLE PROOF
            </span>
            <h4 className="text-lg font-bold text-white tracking-tight">
              Customer Experiences
            </h4>
          </div>

          <div className="space-y-6 flex-grow flex flex-col justify-center">
            {TESTIMONIALS.map((t) => (
              <div 
                key={t.id} 
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4 hover:border-white/10 transition-colors"
              >
                {/* Score */}
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-luxury-gold fill-luxury-gold" />
                  ))}
                </div>
                <p className="text-xs md:text-sm text-gray-300 italic leading-relaxed">
                  "{t.quote}"
                </p>
                {/* Author profile */}
                <div className="flex items-center gap-3 pt-2">
                  <img 
                    src={t.avatar} 
                    alt={t.author} 
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="text-xs font-extrabold text-white">{t.author}</h5>
                    <p className="text-[10px] text-gray-400 font-mono">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center Aspect: Video Reviews Grid (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-bold font-mono text-primary tracking-wide uppercase">
              // PROJECT WALKTROUGHS
            </span>
            <h4 className="text-lg font-bold text-white tracking-tight">
              Video Transformation Clips
            </h4>
          </div>

          {/* Grid of four video blocks */}
          <div className="grid grid-cols-2 gap-4">
            {VIDEOS.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setSelectedVideo(vid)}
                className="group relative h-32 rounded-2xl overflow-hidden border border-white/5 cursor-pointer hover:border-white/20 transition-all shadow-md select-none"
              >
                {/* Image backdrop thumbnail */}
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-45 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-60 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dark fog layout */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 p-3.5 flex flex-col justify-between" />

                {/* Duration indicator */}
                <span className="absolute top-2.5 right-2.5 bg-black/75 text-[9px] font-mono px-1.5 py-0.5 rounded text-gray-300">
                  {vid.duration}
                </span>

                {/* Click Play Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/25 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/90 transition-transform">
                  <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                </div>

                {/* Subtitle bottom display */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <span className="text-[10px] font-bold text-white leading-tight line-clamp-2 uppercase">
                    {vid.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Under videos action button */}
          <button 
            type="button"
            className="w-full text-center py-3 border border-white/10 hover:bg-white/5 rounded-2xl text-xs font-bold text-white uppercase tracking-wider transition-all"
          >
            View Community Gallery (1,240 Renders)
          </button>
        </div>

        {/* Right Aspect: Trust rating & Badges (lg:col-span-3) */}
        <div className="lg:col-span-3 p-8 rounded-3xl bg-white/[0.02] border border-white/5 flex flex-col justify-between text-center relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          
          <div className="space-y-6">
            <span className="text-xs font-bold font-mono text-luxury-gold tracking-wide uppercase block">
              ✦ SECURE VERIFIED RATING
            </span>

            {/* Score block */}
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-black text-white font-mono tracking-tight text-center">
                4.8/5
              </div>
              <div className="flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-luxury-gold fill-luxury-gold" />
                ))}
              </div>
              <p className="text-[11px] text-gray-400 font-mono">
                Excellent TrustScore rating
              </p>
            </div>
          </div>

          {/* App download section */}
          <div className="space-y-4 py-8 border-y border-white/5">
            <span className="text-[10px] text-gray-400 font-mono font-bold tracking-wider uppercase block">
              Download Companion App
            </span>
            <div className="grid grid-cols-1 gap-2 mx-auto max-w-[170px]">
              {/* App store */}
              <button 
                type="button"
                className="px-4 py-2 bg-black hover:bg-white/5 border border-white/10 text-white rounded-xl flex items-center justify-start gap-2.5 text-left text-xs transition-colors"
              >
                <Smartphone className="w-5 h-5 text-primary" />
                <div>
                  <span className="text-[9px] text-gray-400 block font-mono leading-none">Download on the</span>
                  <span className="font-bold text-white text-[11px]">App Store</span>
                </div>
              </button>
              {/* Play Store */}
              <button 
                type="button"
                className="px-4 py-2 bg-black hover:bg-white/5 border border-white/10 text-white rounded-xl flex items-center justify-start gap-2.5 text-left text-xs transition-colors"
              >
                <Smartphone className="w-5 h-5 text-secondary" />
                <div>
                  <span className="text-[9px] text-gray-400 block font-mono leading-none">Get it on</span>
                  <span className="font-bold text-white text-[11px]">Google Play</span>
                </div>
              </button>
            </div>
          </div>

          {/* Private security tag */}
          <div className="flex items-center justify-center gap-2 text-[10px] text-emerald-400 font-mono pt-4 bg-emerald-400/5 py-1.5 rounded-full border border-emerald-400/10">
            <BadgeCheck className="w-4 h-4 text-emerald-400" />
            <span className="font-bold uppercase tracking-wider">SECURE & PRIVATE GENERATION</span>
          </div>
        </div>

      </div>

      {/* Video Modal Display Lighbox */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-950 border border-white/15 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-black/60 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* simulated movie video frame with details */}
              <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={selectedVideo.embedUrl}
                  alt={selectedVideo.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual rendering scan overlay */}
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary to-secondary shadow-[0_0_8px_#6D5EF8] animate-bounce" style={{ animationDuration: '4s' }} />

                <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md border border-white/10 p-4 rounded-2xl text-left space-y-1">
                  <span className="text-[10px] uppercase font-bold text-secondary font-mono">✦ SpaceFlow Studio Walkthrough</span>
                  <h4 className="text-white text-sm font-bold">{selectedVideo.title}</h4>
                  <p className="text-[11px] text-gray-400">
                    A cinematic capture demonstrating real-time AI staging and mesh perspective calculations. All texture layers are assembled automatically on high performance servers.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

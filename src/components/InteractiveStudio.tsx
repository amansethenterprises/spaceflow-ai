/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, DragEvent, ChangeEvent } from 'react';
import { Upload, Sparkles, Wand2, RefreshCw, Layers, Check, CheckCircle } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { motion, AnimatePresence } from 'motion/react';

const PRESET_ROOMS = [
  {
    id: 'living',
    name: 'Empty Modern Living Room',
    before: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200',
    after: {
      Japandi: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=1200',
      Modern: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200',
      Farmhouse: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
      Coastal: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200'
    }
  },
  {
    id: 'kitchen',
    name: 'Worn Unfinished Kitchen',
    before: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=1200',
    after: {
      Japandi: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200',
      Modern: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      Farmhouse: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200',
      Coastal: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200'
    }
  }
];

const PRESET_STYLES = [
  { id: 'Japandi', name: 'Japandi', desc: 'Minimal warmth & organic wooden textures', badge: 'Zen luxury' },
  { id: 'Modern', name: 'Modern Minimal', desc: 'Sleek steel, clean glass, deep contrast', badge: 'High-end' },
  { id: 'Farmhouse', name: 'Warm Farmhouse', desc: 'Reclaimed wood, cozy woven fabrics', badge: 'Rustic' },
  { id: 'Coastal', name: 'Coastal Estate', desc: 'Airy linen, blue tones, white sand vibe', badge: 'Oceanic' }
];

export default function InteractiveStudio() {
  const [selectedRoom, setSelectedRoom] = useState(PRESET_ROOMS[0]);
  const [selectedStyle, setSelectedStyle] = useState('Japandi');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [genStep, setGenStep] = useState('');
  const [showResult, setShowResult] = useState(true);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    'Parsing room structures & volumetric maps...',
    'Analyzing natural ambient sunlight angles...',
    'Placing virtual custom design upholstery...',
    'Rendering global real-time raytraced lighting...',
    'Finishing deep photorealistic interior details...'
  ];

  let progressInterval: NodeJS.Timeout;

  const triggerGeneration = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setShowResult(false);
    setGenStep(steps[0]);

    let stepIndex = 0;
    progressInterval = setInterval(() => {
      setGenerationProgress((p) => {
        const nextProgress = p + 2;
        if (nextProgress >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsGenerating(false);
            setShowResult(true);
          }, 400);
          return 100;
        }

        // Cycle through text steps based on progress
        const calculatedStepIndex = Math.floor((nextProgress / 100) * steps.length);
        if (calculatedStepIndex !== stepIndex && calculatedStepIndex < steps.length) {
          stepIndex = calculatedStepIndex;
          setGenStep(steps[stepIndex]);
        }
        return nextProgress;
      });
    }, 45);
  };

  useEffect(() => {
    return () => {
      if (progressInterval) clearInterval(progressInterval);
    };
  }, []);

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      setShowResult(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      setShowResult(false);
    }
  };

  const resetUploaded = () => {
    setUploadedImage(null);
    setShowResult(true);
  };

  // Get active images
  const beforeImg = uploadedImage || selectedRoom.before;
  // If uploaded, we map to selected style but fallback JAPANDI
  const afterImg = selectedRoom.after[selectedStyle as keyof typeof selectedRoom.after] || selectedRoom.after.Japandi;

  return (
    <div id="interactive-studio-workspace" className="p-6 md:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        
        {/* Left Side: Setup Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            
            {/* Step 1 heading */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF8ECF] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF8ECF] animate-ping" />
                Live Playground
              </span>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                Staging Control Center
              </h3>
              <p className="text-xs text-text-muted">
                Experience full-scale architectural rendering. Choose a template or drop your own scene.
              </p>
            </div>

            {/* Room Picker Selector */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-text-muted tracking-wider uppercase">
                1. Select Room Template
              </label>
              <div className="grid grid-cols-2 gap-3">
                {PRESET_ROOMS.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => {
                      setSelectedRoom(room);
                      setUploadedImage(null);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedRoom.id === room.id && !uploadedImage
                        ? 'border-primary/60 bg-primary/10 text-white shadow-[0_0_15px_rgba(109,94,248,0.15)]'
                        : 'border-white/5 bg-white/5 hover:bg-white/10 text-gray-400'
                    }`}
                  >
                    <span className="text-xs font-medium block text-white">{room.id === 'living' ? 'Living Room' : 'Kitchen'}</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">{room.name}</span>
                  </button>
                ))}
              </div>

              {/* Upload Dragzone */}
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-3 text-center cursor-pointer transition-all ${
                  dragActive 
                    ? 'border-primary bg-primary/15' 
                    : uploadedImage 
                      ? 'border-emerald-500 bg-emerald-500/5' 
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex items-center justify-center gap-2.5">
                  <Upload className={`w-4 h-4 ${uploadedImage ? 'text-emerald-400' : 'text-primary'}`} />
                  <span className="text-xs font-medium text-white">
                    {uploadedImage ? "Custom image uploaded!" : "Drag & Drop Your Room Photo"}
                  </span>
                </div>
                {uploadedImage && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); resetUploaded(); }} 
                    className="text-[9px] text-red-400 hover:underline mt-1 block mx-auto font-medium"
                  >
                    Remove custom upload
                  </button>
                )}
              </div>
            </div>

            {/* Design Style Selection */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-text-muted tracking-wider uppercase flex items-center justify-between">
                <span>2. Select Luxury Design Style</span>
                <span className="text-[10px] text-primary font-bold normal-case">80+ more in Pro</span>
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                {PRESET_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`relative p-3 rounded-xl border text-left transition-all overflow-hidden ${
                      selectedStyle === style.id
                        ? 'border-secondary/60 bg-secondary/15 text-white'
                        : 'border-white/5 bg-white/5 hover:bg-white/10 text-gray-400'
                    }`}
                  >
                    {/* Style micro active glow dot */}
                    {selectedStyle === style.id && (
                      <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                    )}
                    <span className="text-xs font-semibold block text-white">{style.name}</span>
                    <span className="text-[9px] text-gray-400 block leading-tight mt-0.5">{style.desc}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Large CTA action */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <button
              onClick={triggerGeneration}
              disabled={isGenerating}
              className={`w-full py-4 px-6 rounded-xl font-semibold tracking-wide flex items-center justify-center gap-2.5 transition-all text-sm ${
                isGenerating
                  ? 'bg-white/10 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary to-secondary hover:translate-y-[-2px] hover:shadow-[0_4px_25px_rgba(109,94,248,0.4)] text-white active:translate-y-[0px]'
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-[#FF8ECF]" />
                  <span>Configuring AI Engines...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 text-luxury-gold" />
                  <span>Generate AI Interior Render</span>
                </>
              )}
            </button>
            <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono px-1">
              <span>EST. RENDER TIME: ~4.2S</span>
              <span className="text-luxury-gold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-luxury-gold fill-luxury-gold animate-bounce" /> 
                FREE CREDITS REMAINING: 250
              </span>
            </div>
          </div>

        </div>

        {/* Right Side: Virtual Staging Display Window */}
        <div className="lg:col-span-7 flex flex-col justify-center min-h-[360px] md:min-h-[480px]">
          <div className="w-full h-full min-h-[320px] bg-black/40 rounded-2xl md:rounded-3xl border border-white/5 p-4 flex flex-col items-stretch justify-center relative overflow-hidden backdrop-blur-md">
            
            <AnimatePresence mode="wait">
              {isGenerating ? (
                /* Glowing AI Engine Progress Screen */
                <motion.div
                  key="generating"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="flex flex-col items-center justify-center space-y-6 py-12 px-6 h-full text-center"
                >
                  <div className="relative">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-pink-glow to-secondary opacity-75 blur animate-spin" style={{ animationDuration: '3s' }} />
                    <div className="relative w-20 h-20 rounded-full bg-gray-950 flex items-center justify-center border border-white/10">
                      <Sparkles className="w-10 h-10 text-primary animate-pulse" />
                    </div>
                    {/* Float credits indicator */}
                    <div className="absolute -bottom-2 -right-2 bg-pink-glow text-gray-955 text-[9px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                      -1 Credit
                    </div>
                  </div>

                  <div className="space-y-2 max-w-sm">
                    <h4 className="text-white text-lg font-bold tracking-tight">Rerouting SpaceFlow AI Nodes</h4>
                    <p className="text-xs text-gray-400 font-mono h-4 overflow-hidden text-ellipsis whitespace-nowrap text-secondary/90">
                      {genStep}
                    </p>
                  </div>

                  {/* Progress Line */}
                  <div className="w-full max-w-xs space-y-1.5">
                    <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                      <span>GENERATING MATERIALS</span>
                      <span>{generationProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div 
                        className="h-full bg-gradient-to-r from-primary via-pink-glow to-secondary transition-all duration-300 shadow-[0_0_8px_#A855F7]" 
                        style={{ width: `${generationProgress}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
                
              ) : showResult ? (
                /* Completed Interactive Slider Image */
                <motion.div
                  key="result"
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full flex flex-col justify-between"
                >
                  <div className="relative flex-grow flex items-center justify-center rounded-xl overflow-hidden shadow-inner">
                    <BeforeAfterSlider
                      beforeImage={beforeImg}
                      afterImage={afterImg}
                      beforeLabel={uploadedImage ? "Your Loaded Photo" : "Real Estate Source"}
                      afterLabel={`${selectedStyle} Masterpiece`}
                      className="w-full h-full min-h-[300px] md:min-h-[400px] aspect-[4/3] rounded-xl border border-white/5"
                    />
                  </div>

                  {/* Tiny instruction footer */}
                  <div className="mt-3 flex items-center justify-between px-1">
                    <span className="text-[10px] text-gray-500 font-medium tracking-wide uppercase flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-gray-400" /> Use Slider to view original blank space
                    </span>
                    <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      4K Render Finished in 4.2s
                    </span>
                  </div>
                </motion.div>
              ) : (
                /* Empty / Upload State Ready to generate */
                <motion.div
                  key="ready"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary/80">
                    <Upload className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white text-base font-bold">New Custom Photo Storing...</h4>
                    <p className="text-xs text-gray-400 max-w-xs leading-normal">
                      Your custom room structure is processed structure-safe. Choose a style on the left and click **Generate** to render instantly!
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </div>
  );
}

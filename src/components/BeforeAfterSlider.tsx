/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { Eye, Sparkles } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Original Room",
  afterLabel = "AI SpaceFlow Render",
  className = ""
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0-100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: globalThis.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: globalThis.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const onMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    setIsDragging(true);
  };

  return (
    <div 
      id="before-after-slider-container"
      ref={containerRef}
      className={`relative overflow-hidden select-none touch-none rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl group ${className}`}
    >
      {/* Before Image */}
      <img
        id="slider-before-img"
        src={beforeImage}
        alt="Before transformation"
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />

      <div 
        id="slider-before-badge"
        className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wider text-white uppercase z-10 border border-white/10 flex items-center gap-1.5"
      >
        <Eye className="w-3.5 h-3.5 opacity-80" />
        {beforeLabel}
      </div>

      {/* After Image Container (clipped via flex/width) */}
      <div 
        id="slider-after-container"
        className="absolute top-0 right-0 h-full overflow-hidden pointer-events-none"
        style={{ width: `${100 - sliderPosition}%`, left: `${sliderPosition}%` }}
      >
        <img
          id="slider-after-img"
          src={afterImage}
          alt="After transformation"
          className="absolute top-0 right-0 object-cover pointer-events-none"
          style={{ 
            width: containerRef.current?.offsetWidth || '100vw', 
            maxWidth: 'none',
            height: containerRef.current?.offsetHeight || '100%',
          }}
          referrerPolicy="no-referrer"
        />
      </div>

      <div 
        id="slider-after-badge"
        className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wider text-white uppercase z-10 border border-primary/20 flex items-center gap-1.5 shadow-[0_0_15px_rgba(109,94,248,0.3)] animate-pulse"
      >
        <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
        {afterLabel}
      </div>

      {/* Separator / Drag Handler */}
      <div 
        id="slider-drag-handle"
        className="absolute top-0 bottom-0 w-1 cursor-ew-resize z-20 hover:scale-x-125 transition-transform"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        {/* Glowing visual bar */}
        <div className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-b from-primary to-secondary shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
        
        {/* Center Pill Button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          <div className="flex gap-0.5 items-center">
            <span className="w-1.5 h-1.5 border-l-2 border-b-2 border-white -rotate-45 block" />
            <span className="w-1.5 h-1.5 border-r-2 border-t-2 border-white -rotate-45 block ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

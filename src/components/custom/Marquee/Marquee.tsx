'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Marquee = ({ reverse = false, speed = 50 }: { reverse?: boolean, speed?: number }) => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const textArray = [
    "Marketing",
    "Technology", 
    "Branding",
    "Automation",
    "Strategy"
  ];

  useLayoutEffect(() => {
    if (!marqueeRef.current) return;

    const marqueeContent = marqueeRef.current.querySelector('.marquee-content');
    if (!marqueeContent) return;

    const contentWidth = marqueeContent.scrollWidth / 2;

    animationRef.current = gsap.to(marqueeContent, {
      x: reverse ? contentWidth : -contentWidth,
      duration: speed,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % contentWidth)
      }
    });

    return () => {
      animationRef.current?.kill();
    };
  }, [reverse, speed]);

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
    if (animationRef.current) {
      animationRef.current.pause();
    }
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    if (animationRef.current) {
      animationRef.current.play();
    }
  };

  return (
    <div ref={marqueeRef} className="relative flex overflow-hidden border-y border-white/10 bg-black py-4">
      <div className="marquee-content whitespace-nowrap flex gap-12">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex gap-12">
            {textArray.map((textItem, textIndex) => (
              <span
                key={`${i}-${textIndex}`}
                className={`text-xl md:text-3xl font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  hoveredIndex === textIndex
                    ? 'text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]'
                    : 'text-white/20 hover:text-white/40'
                }`}
                onMouseEnter={() => handleMouseEnter(textIndex)}
                onMouseLeave={handleMouseLeave}
              >
                {textItem}
              </span>
            ))}
            <span className="text-white/40 mx-2">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
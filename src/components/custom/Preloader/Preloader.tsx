"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete?: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const containerRef = useRef(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      timelineRef.current = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      // Animate line width
      timelineRef.current.to(".loader-line", {
        width: "100%",
        duration: 1.5,
        ease: "power2.inOut",
      })
        // Reveal text briefly
        .to(".loader-text", {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          delay: -0.2,
        })
        // Fade out center elements
        .to([".loader-line", ".loader-text-container"], {
          opacity: 0,
          duration: 0.2,
          delay: 0.2,
        })
        // Split curtains
        .to(
          ".curtain-top",
          {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut",
          },
          "split"
        )
        .to(
          ".curtain-bottom",
          {
            yPercent: 100,
            duration: 1.2,
            ease: "power4.inOut",
          },
          "split"
        )
        .set(containerRef.current, {
          display: "none"
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-100 flex flex-col pointer-events-none"
    >
      <div className="curtain-top flex-1 bg-black w-full relative flex items-end justify-center border-b border-white/10 z-20">
        <div className="loader-text-container pb-6 overflow-hidden">
          <div className="loader-text text-white text-2xl md:text-4xl font-black uppercase tracking-tighter translate-y-full opacity-0">
            Rivixo.in
          </div>
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 md:w-64 h-0.5 bg-white/20 z-30 overflow-hidden">
        <div className="loader-line w-0 h-full bg-white"></div>
      </div>

      <div className="curtain-bottom flex-1 bg-black w-full relative flex items-start justify-center border-t border-white/10 z-20">
        <div className="loader-text-container pt-6 overflow-hidden">
          <div className="loader-text text-gray-500 text-xs font-bold uppercase tracking-[0.2em] translate-y-full opacity-0">
            Digital Growth Partner
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;

'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ImageMarquee = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  gsap.registerPlugin(ScrollTrigger);

  const images = [
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800",
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.image-marquee-heading', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      const marqueeContent = marqueeRef.current?.querySelector('.marquee-content') as HTMLElement | null;
      if (marqueeContent) {
        const contentWidth = marqueeContent.scrollWidth / 3;

        gsap.to(marqueeContent, {
          x: -contentWidth,
          duration: 20,
          ease: 'none',
          repeat: -1,
          modifiers: {
            x: gsap.utils.unitize(x => parseFloat(x) % contentWidth)
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="industries"
      className="py-20 md:py-32 bg-black border-y border-white/5 relative z-10"
    >
      <div className="px-6 max-w-[1800px] mx-auto mb-12 flex justify-between items-end">
        <h2 className="image-marquee-heading text-2xl md:text-4xl font-bold uppercase tracking-widest text-white">
          Industries We Serve
        </h2>
        <span className="text-gray-500 text-sm">Serving Global Clients</span>
      </div>

      <div
        ref={marqueeRef}
        className="relative overflow-hidden"
      >
        <div className="marquee-content flex gap-8" style={{ display: 'flex', whiteSpace: 'nowrap' }}>
          {[...images, ...images, ...images].map((src, i) => (
            <div
              key={i}
              className="w-[300px] h-[200px] md:w-[400px] md:h-[280px] shrink-0 grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden rounded-lg relative group"
            >
              <img
                src={src}
                alt="Industry"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold uppercase tracking-widest text-sm">
                  Case Study
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageMarquee;
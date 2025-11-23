'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Stats = () => {
  const containerRef = useRef(null);

  gsap.registerPlugin(ScrollTrigger);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-item', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 20%',
          toggleActions: 'play none none none'
        }
      });

      // Animate the numbers counting up
      gsap.from('.stat-number', {
        textContent: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 20%',
          toggleActions: 'play none none none'
        },
        snap: { textContent: 1 }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-black border-b border-white/10 py-16 md:py-24 px-6">
      <div className="w-full mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { num: "5", suffix: "+", label: "Years Experience" },
            { num: "200", suffix: "+", label: "Projects Shipped" },
            { num: "150M", suffix: "+", label: "Audience Reach" },
            { num: "98", suffix: "%", label: "Retention Rate" }
          ].map((stat, i) => (
            <div key={i} className="stat-item flex flex-col justify-center items-center">
              <div className="flex items-baseline gap-1 md:gap-2 mb-4">
                <h3 className="stat-number text-4xl md:text-6xl font-black text-white tracking-tighter">
                  {stat.num}
                </h3>
                <span className="text-2xl md:text-4xl font-black text-white/60 tracking-tighter">
                  {stat.suffix}
                </span>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
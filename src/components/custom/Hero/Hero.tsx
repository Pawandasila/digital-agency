"use client";
import { ArrowUpRight, Play } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import Marquee from "../Marquee/Marquee";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Hero = () => {
  const containerRef = useRef(null);

  gsap.registerPlugin(ScrollTrigger);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const entranceTimeline = gsap.timeline();

      entranceTimeline.from(
        ".hero-img",
        {
          y: 100,
          opacity: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.2,
        },
        0
      );

      entranceTimeline.from(
        ".hero-text",
        {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power2.out",
        },
        0
      );

      gsap.to(".hero-img", {
        y: -50,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom top",
          scrub: 0.5,
          markers: false,
        },
      });

      gsap.to(".hero-text", {
        y: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "50% top",
          scrub: 0.5,
          markers: false,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen pt-28 pb-0 flex flex-col justify-between relative overflow-hidden"
    >
      <div className="flex-1 flex flex-col justify-start px-6 max-w-[1800px] mx-auto w-full z-10">
        <div className="hero-text inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 w-fit mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Digital Growth Partner
          </span>
        </div>

        <h1 className="hero-text text-[11vw] leading-[0.85] editorial-text font-black uppercase tracking-tighter text-white mb-12">
          Rise <span className="text-gray-600">Digitally.</span> <br />
          Grow <span className="text-gray-600">Smart.</span>
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 h-[30vh] md:h-[40vh] mb-12 w-full">
          <div className="hero-img h-full w-full overflow-hidden rounded-sm relative group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800"
              alt="Creative Strategy"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
            />
            <div className="absolute bottom-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-bold uppercase tracking-widest bg-white text-black px-2 py-1">
                Strategy
              </span>
            </div>
          </div>

          <div className="hero-img col-span-2 h-full w-full overflow-hidden rounded-sm relative group hidden md:block">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600"
              alt="Modern Workspace"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
            />
            <div className="absolute center z-20 inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                <Play size={24} fill="white" />
              </div>
            </div>
          </div>

          <div className="hero-img h-full w-full overflow-hidden rounded-sm relative group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
              alt="Future Tech"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
            />
            <div className="absolute bottom-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-bold uppercase tracking-widest bg-white text-black px-2 py-1">
                Tech
              </span>
            </div>
          </div>
        </div>

        <div className="hero-text grid md:grid-cols-2 gap-12 items-end border-t border-white/20 pt-8 pb-12">
          <p className="text-lg md:text-xl text-gray-400 max-w-5xl leading-relaxed">
            At Rivixo.AI, we help startups, SMEs, clinics, retail stores, institutes, personal brands and enterprises scale online through powerful marketing, automation & technology
          </p>
          <div className="flex gap-6 md:justify-end">
            <button className="h-14 px-8 rounded-full bg-white text-black font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors">
              Get Free Consultation
            </button>
            <button className="h-14 w-14 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <ArrowUpRight size={24} />
            </button>
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  );
};

export default Hero;

"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import gsap from "gsap";


const ServicesList = () => {
  const [hoveredImg, setHoveredImg] = useState<string | null>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef(null);

  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (revealRef.current) {
      const { clientX, clientY } = e;
      
      gsap.to(revealRef.current, {
        left: clientX,
        top: clientY,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  };

  const services = [
    {
      id: "01",
      title: "Digital Marketing",
      desc: "Social Media, Ads, SEO & Ranking",
      tags: ["Instagram", "Google Ads", "SEO", "Influencer"],
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "02",
      title: "Web Development",
      desc: "Websites, E-Commerce & Portfolios",
      tags: ["React", "Shopify", "Wordpress", "Next.js"],
      img: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "03",
      title: "AI & Technology",
      desc: "Apps, Chatbots & Automation",
      tags: ["Mobile Apps", "WhatsApp AI", "CRM", "SaaS"],
      img: "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "04",
      title: "Creative Studio",
      desc: "Branding, Video & Design",
      tags: ["Logo Design", "Reels", "Photoshoots", "Brand Story"],
      img: "https://images.unsplash.com/photo-1558655146-d09347e0c766?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "05",
      title: "Growth Strategy",
      desc: "Consulting, Funnels & Analytics",
      tags: ["Funnels", "Analytics", "Positioning", "Campaigns"],
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section 
      id="services" 
      className="py-24 md:py-32 bg-[#050505] relative overflow-hidden z-20" 
      onMouseMove={handleMouseMove}
      ref={containerRef}
    >
       {/* Floating Image Reveal Element (Desktop Only) */}
       <div 
         ref={revealRef} 
         className={`service-img-reveal ${hoveredImg ? 'active' : ''} hidden md:block`}
         style={{ transform: 'translate(-50%, -50%)' }} 
       >
         {hoveredImg && <img src={hoveredImg} alt="Service" className="w-full h-full object-cover" />}
       </div>

       <div className="max-w-[1800px] mx-auto px-6 relative z-20">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 border-b border-white/10 pb-8">
           <h2 className="text-[12vw] font-black uppercase tracking-tighter leading-none text-white md:mix-blend-difference">Services</h2>
           <p className="text-xl font-light text-gray-400 max-w-sm mb-4 mt-8 md:mt-0">
             End-to-end growth partner tailored for your specific niche.
           </p>
         </div>

         <div className="space-y-6 md:space-y-0">
           {services.map((service) => (
             <div key={service.id}>
                 {/* Desktop List View - Removed 'cursor-none' to keep cursor visible */}
                 <div 
                    className="hidden md:flex group border-b border-white/10 py-16 flex-col md:flex-row md:items-center justify-between gap-8 transition-all duration-300 hover:opacity-100 opacity-60 hover:px-8"
                    onMouseEnter={() => setHoveredImg(service.img)}
                    onMouseLeave={() => setHoveredImg(null)}
                 >
                    <div className="md:w-1/4 pointer-events-none">
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-2 block">/ {service.id}</span>
                        <p className="text-lg text-gray-300">{service.desc}</p>
                    </div>
                    <div className="md:w-1/2 pointer-events-none">
                        <h3 className="text-7xl font-bold uppercase tracking-tighter group-hover:translate-x-4 transition-transform duration-500 mix-blend-difference">{service.title}</h3>
                    </div>
                    <div className="md:w-1/4 flex justify-end pointer-events-none">
                        <div className="h-12 w-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <ArrowUpRight size={20} />
                        </div>
                    </div>
                 </div>

                 {/* Mobile Card View - Improved Design */}
                 <div className="md:hidden relative group overflow-hidden rounded-xl bg-linear-to-br from-[#111] to-[#0a0a0a] border border-white/10 shadow-2xl">
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                        <img src={service.img} alt="" className="w-full h-full object-cover grayscale" />
                        <div className="absolute inset-0 bg-linear-to-t from-black via-black/80 to-transparent"></div>
                    </div>
                    
                    <div className="relative z-10 p-8 flex flex-col h-full min-h-[300px] justify-between">
                        <div className="flex justify-between items-start">
                             <span className="text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full backdrop-blur-md">
                                 {service.id}
                             </span>
                             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                                <ArrowUpRight size={20} className="text-white" />
                             </div>
                        </div>
                        
                        <div>
                             <h3 className="text-3xl font-black uppercase tracking-tight mb-2 text-white leading-none">
                                 {service.title}
                             </h3>
                             <p className="text-gray-400 text-sm mb-6 line-clamp-2 border-l-2 border-white/20 pl-4">
                                 {service.desc}
                             </p>
                             <div className="flex flex-wrap gap-2">
                                 {service.tags.slice(0, 3).map(tag => (
                                     <span key={tag} className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-3 py-1.5 rounded-sm">
                                         {tag}
                                     </span>
                                 ))}
                             </div>
                        </div>
                    </div>
                 </div>
             </div>
           ))}
         </div>
       </div>
    </section>
  );
};

export default ServicesList;

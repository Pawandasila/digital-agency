const Portfolio = () => {
  return (
    <section id="work" className="py-32 px-6 max-w-[1800px] mx-auto bg-black relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
         <div>
           <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Selected Work</div>
           <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">Recent Projects</h2>
         </div>
         <button className="hidden md:flex items-center gap-2 border border-white/20 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-colors uppercase text-xs font-bold tracking-widest">
           View All Cases
         </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {[
          {
            title: "Fashion King",
            cat: "Social Media & Ads",
            img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000",
            res: "+200% Sales Growth"
          },
          {
            title: "TechBazaar",
            cat: "E-Commerce Dev",
            img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000",
            res: "Automated Operations"
          },
          {
            title: "Glow & Shine",
            cat: "Branding & Identity",
            img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000",
            res: "Premium Rebrand"
          },
          {
            title: "Healthy Smile",
            cat: "Lead Generation",
            img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
            res: "50+ New Patients/Mo"
          }
        ].map((item, i) => (
          <div key={i} className={`group relative ${i % 2 === 1 ? 'md:mt-24' : ''}`}>
             <div className="aspect-4/5 overflow-hidden bg-gray-900 mb-6 relative">
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
               <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute bottom-6 left-6 z-20 bg-white text-black px-4 py-2 text-xs font-bold uppercase tracking-widest">
                 {item.res}
               </div>
             </div>
             <h3 className="text-3xl font-bold uppercase mb-2 group-hover:underline decoration-1 underline-offset-4">{item.title}</h3>
             <p className="text-gray-500 text-sm uppercase tracking-widest">{item.cat}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
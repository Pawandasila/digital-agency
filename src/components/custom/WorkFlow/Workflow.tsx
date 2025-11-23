import { ArrowRight } from "lucide-react";

const Workflow = () => {
  return (
    <section
      id="process"
      className="py-32 px-6 max-w-[1800px] mx-auto bg-black relative z-10 border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <div className="sticky top-32">
            <h2 className="text-[4rem] md:text-[6rem] leading-none font-black uppercase tracking-tighter mb-8 text-white">
              Our <br /> <span className="text-gray-600">Process.</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-sm mb-12">
              A refined framework designed to take you from concept to market
              dominance efficiently.
            </p>
            <div className="flex flex-col gap-4">
              <button className="w-fit rounded-full border border-white/20 px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-black transition-colors flex items-center gap-2">
                Start a Project <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="md:w-2/3 space-y-0 pt-8 md:pt-32">
          {[
            {
              num: "01",
              title: "Discovery & Audit",
              text: "We dive deep into your brand architecture, analyzing market position, competitors, and current bottlenecks to find untapped opportunities.",
            },
            {
              num: "02",
              title: "Strategic Roadmap",
              text: "We craft a bespoke action plan. No guesswork—just data-backed strategies covering design, development, and marketing channels.",
            },
            {
              num: "03",
              title: "Creative Execution",
              text: "Our design and dev teams build your digital assets. High-end aesthetics meet functional performance. We build systems, not just pages.",
            },
            {
              num: "04",
              title: "Growth & Scale",
              text: "Launch is just the beginning. We optimize campaigns, analyze data, and scale what works, ensuring consistent ROI and market expansion.",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="group border-t border-white/10 py-16 hover:bg-[#050505] transition-colors"
            >
              <div className="flex flex-col md:flex-row gap-8 md:gap-20">
                <div className="md:w-32">
                  <span className="text-6xl font-black text-transparent stroke-text group-hover:text-white transition-colors duration-500 font-sans opacity-50">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6 group-hover:translate-x-4 transition-transform duration-300">
                    {step.title}
                  </h3>
                  <p className="text-xl text-gray-500 leading-relaxed max-w-xl group-hover:text-gray-300 transition-colors">
                    {step.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Workflow;

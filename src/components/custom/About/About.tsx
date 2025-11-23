import { Quote } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-32 px-6 max-w-[1800px] mx-auto bg-black relative z-10">
      <div className="grid md:grid-cols-12 gap-16">
        <div className="md:col-span-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-8 sticky top-32">Who We Are</h2>
        </div>
        <div className="md:col-span-8">
          <h3 className="text-4xl md:text-6xl font-bold uppercase leading-tight mb-12 tracking-tight">
            We don't just promote brands. <br/>
            <span className="text-gray-500">We transform them into digital powerhouses.</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="space-y-6">
                <div className="bg-[#111] p-8 border-l-2 border-white/20 hover:border-blue-500 transition-colors">
                    <h4 className="text-xl font-bold uppercase mb-4 text-white">Our Vision</h4>
                    <p className="text-gray-400 leading-relaxed">
                        To become the most trusted digital growth partner by making marketing, automation & technology accessible to every business, regardless of size.
                    </p>
                </div>
                 <div className="bg-[#111] p-8 border-l-2 border-white/20 hover:border-purple-500 transition-colors">
                    <h4 className="text-xl font-bold uppercase mb-4 text-white">Our Mission</h4>
                    <p className="text-gray-400 leading-relaxed">
                        To scale businesses smartly using innovative strategies and modern technology. 
                        <span className="block mt-2 text-white font-medium">Creativity + Technology = Guaranteed Growth.</span>
                    </p>
                </div>
            </div>
            
            <div className="relative">
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  Rivixo.AI is a full-stack digital growth company dedicated to helping every type of business succeed online. From local shops to global startups, we create custom strategies that build brand visibility.
                </p>
                <div className="bg-[#111] p-8 border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                    <Quote size={80} />
                    </div>
                    <div className="relative z-10">
                    <h4 className="text-lg font-bold mb-4 uppercase text-gray-500 tracking-widest">Founder's Word</h4>
                    <p className="text-xl font-light italic text-gray-300 mb-6 leading-relaxed">
                        "Every business has unlimited potential — it simply needs the right digital push. At Rivixo.AI, we don’t chase trends. We build real strategies."
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs">AP</div>
                        <div>
                        <div className="font-bold uppercase tracking-wide text-sm">A.P.</div>
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest">Founder, Rivixo.AI</div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
import { Instagram, Linkedin, Phone, Quote, Star, Twitter } from "lucide-react";

const Testimonials = () => {
  return (
    <section className="py-32 px-6 max-w-[1800px] mx-auto bg-black relative z-10 overflow-hidden">
      <h3 className="text-center text-4xl md:text-6xl font-black text-white mb-16 tracking-tighter">
        Where Brands Shine
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="flex justify-center mb-20 relative h-32 md:h-48">
          <div className="absolute -top-10 flex flex-col items-center animate-swing origin-top z-20">
            <div className="h-16 md:h-24 w-64 md:w-96 relative">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 50"
                preserveAspectRatio="none"
              >
                <line
                  x1="50"
                  y1="0"
                  x2="20"
                  y2="100"
                  stroke="#333"
                  strokeWidth="0.5"
                />
                <line
                  x1="50"
                  y1="0"
                  x2="80"
                  y2="100"
                  stroke="#333"
                  strokeWidth="0.5"
                />
              </svg>
            </div>

            <div className="bg-[#f97316] text-white px-6 py-3 md:px-8 md:py-4 rounded-lg shadow-2xl relative transform -rotate-1">
              <h2 className="text-xl md:text-3xl font-bold uppercase tracking-tight whitespace-nowrap">
                What users say about us
              </h2>
              <div className="absolute inset-1 border-2 border-dashed border-white/50 rounded-md"></div>
            </div>
          </div>
        </div>

        <div className="bg-[#111] p-8 rounded-xl border border-white/10 relative group hover:border-white/20 transition-all">
          <div className="absolute top-4 right-4 text-gray-600">
            <Twitter size={16} />
          </div>
          <p className="text-gray-300 mb-6 text-sm leading-relaxed">
            "Rivixo.AI increased my store’s sales through reels & ads. We now
            get daily customers from Instagram and Google. The ROI has been
            incredible."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center font-bold text-xs text-white">
              FK
            </div>
            <div>
              <div className="font-bold text-sm text-white">Fashion King</div>
              <div className="text-xs text-gray-500">Retail Store</div>
            </div>
          </div>
        </div>

        <div className="bg-[#111] p-8 rounded-xl border border-white/10 relative group hover:border-white/20 transition-all">
          <div className="absolute top-4 right-4 text-gray-600">
            <Linkedin size={16} />
          </div>
          <p className="text-gray-300 mb-6 text-sm leading-relaxed">
            "Our clinic’s appointment bookings boosted online. Very professional
            service and reliable support. They truly understand the medical
            niche."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center font-bold text-xs text-white">
              HS
            </div>
            <div>
              <div className="font-bold text-sm text-white">Dr. Mehta</div>
              <div className="text-xs text-gray-500">Healthy Smile Clinic</div>
            </div>
          </div>
        </div>

        <div className="bg-[#111] p-8 rounded-xl border border-white/10 relative group hover:border-white/20 transition-all md:row-span-2">
          <div className="absolute top-4 right-4 text-gray-600">
            <Instagram size={16} />
          </div>
          <p className="text-white text-lg font-medium mb-6 leading-relaxed">
            "Rivixo.AI built our website, ads and chatbot. Now our entire
            business runs digitally and efficiently. The automation saves us
            hours every day. I was amazed by the quality of the content
            including videos."
          </p>
          <div className="flex items-center gap-3 mt-auto">
            <div className="w-12 h-12 bg-purple-900 rounded-full flex items-center justify-center font-bold text-sm text-white">
              TB
            </div>
            <div>
              <div className="font-bold text-base text-white">TechBazaar</div>
              <div className="text-xs text-gray-500">Founder</div>
            </div>
          </div>
        </div>

        <div className="bg-[#111] p-8 rounded-xl border border-white/10 relative group hover:border-white/20 transition-all">
          <div className="absolute top-4 right-4 text-gray-600">
            <Quote size={16} />
          </div>
          <p className="text-gray-300 mb-6 text-sm leading-relaxed">
            "Best agency for social media! They designed a premium identity for
            our salon brand. The aesthetics are top-notch."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pink-900 rounded-full flex items-center justify-center font-bold text-xs text-white">
              GS
            </div>
            <div>
              <div className="font-bold text-sm text-white">Sarah J.</div>
              <div className="text-xs text-gray-500">Glow & Shine</div>
            </div>
          </div>
        </div>

        <div className="bg-[#111] p-8 rounded-xl border border-white/10 relative group hover:border-white/20 transition-all">
          <div className="absolute top-4 right-4 text-gray-600">
            <Star size={16} />
          </div>
          <p className="text-gray-300 mb-6 text-sm leading-relaxed">
            "If you are a startup, Rivixo should be your biggest source of
            growth. They handle everything from tech to marketing."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-900 rounded-full flex items-center justify-center font-bold text-xs text-white">
              RS
            </div>
            <div>
              <div className="font-bold text-sm text-white">Rahul S.</div>
              <div className="text-xs text-gray-500">Tech Entrepreneur</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

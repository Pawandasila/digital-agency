import { Globe, Mail, Phone } from "lucide-react";

const Contact = () => {
  return (
    <footer id="contact" className="bg-[#050505] pt-32 pb-10 px-6 relative z-10">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid md:grid-cols-2 gap-20 mb-32">
          <div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-12">
              Let's Scale <br/> Your Brand.
            </h2>
            <div className="flex flex-col gap-6">
               <a href="mailto:hello@rivixo.ai" className="text-2xl hover:text-gray-400 transition-colors flex items-center gap-4">
                 <Mail /> hello@rivixo.ai
               </a>
               <a href="tel:+917037148779" className="text-2xl hover:text-gray-400 transition-colors flex items-center gap-4">
                 <Phone /> +91 7037148779
               </a>
               <div className="text-2xl text-gray-500 flex items-center gap-4">
                 <Globe /> Serving Worldwide
               </div>
            </div>
          </div>
          
          <div className="bg-white/5 p-8 md:p-12 border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold uppercase mb-8">Get a Free Consultation</h3>
            <form className="space-y-6">
              <input type="text" placeholder="YOUR NAME" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-white transition-colors" />
              <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-white transition-colors" />
              <select className="w-full bg-transparent border-b border-white/20 py-4 text-gray-400 focus:outline-none focus:border-white transition-colors">
                <option className="bg-black">SELECT SERVICE</option>
                <option className="bg-black">Digital Marketing</option>
                <option className="bg-black">Web Development</option>
                <option className="bg-black">AI Automation</option>
              </select>
              <button className="w-full bg-white text-black font-bold uppercase tracking-widest py-6 mt-8 hover:bg-gray-200 transition-colors">
                Send Request
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs font-bold uppercase tracking-widest text-gray-500">
           <p>© 2025 Rivixo.AI. All rights reserved.</p>
           <div className="flex gap-8 mt-4 md:mt-0">
             <a href="#" className="hover:text-white">Instagram</a>
             <a href="#" className="hover:text-white">LinkedIn</a>
             <a href="#" className="hover:text-white">Privacy</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
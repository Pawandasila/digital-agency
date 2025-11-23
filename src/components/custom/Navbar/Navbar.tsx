'use client'

import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-nav transition-all duration-300 border-b border-white/10">
      <div className="max-w-[1800px] mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tighter uppercase">Rivixo<span className="text-gray-500">.AI</span></a>
        
        <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-widest text-gray-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#industries" className="hover:text-white transition-colors">Industries</a>
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <button className="bg-white text-black px-6 py-2 rounded-none font-bold hover:bg-gray-200 transition-colors uppercase tracking-wider text-xs">
            Get a Quote
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col gap-4 md:hidden">
          <a href="#about" className="text-2xl font-bold uppercase" onClick={() => setIsOpen(false)}>About</a>
          <a href="#services" className="text-2xl font-bold uppercase" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#work" className="text-2xl font-bold uppercase" onClick={() => setIsOpen(false)}>Work</a>
          <button className="bg-white text-black w-full py-4 mt-4 font-bold uppercase">
            Start Project
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
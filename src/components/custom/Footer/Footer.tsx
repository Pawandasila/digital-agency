const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 pt-20 pb-8 px-6 relative z-10 overflow-hidden">
            <div className="max-w-[1800px] mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
                    <div>
                        <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-500">Sitemap</h4>
                        <ul className="space-y-4 text-sm font-medium uppercase tracking-wide">
                            <li><a href="#" className="hover:text-gray-400 transition-colors">Home</a></li>
                            <li><a href="#services" className="hover:text-gray-400 transition-colors">Services</a></li>
                            <li><a href="#work" className="hover:text-gray-400 transition-colors">Work</a></li>
                            <li><a href="#about" className="hover:text-gray-400 transition-colors">Agency</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-500">Socials</h4>
                        <ul className="space-y-4 text-sm font-medium uppercase tracking-wide">
                            <li><a href="#" className="hover:text-gray-400 transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-gray-400 transition-colors">LinkedIn</a></li>
                            <li><a href="#" className="hover:text-gray-400 transition-colors">Twitter X</a></li>
                            <li><a href="#" className="hover:text-gray-400 transition-colors">Facebook</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-500">Legal</h4>
                        <ul className="space-y-4 text-sm font-medium uppercase tracking-wide">
                            <li><a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-gray-400 transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-500">Contact</h4>
                        <p className="text-sm text-gray-400 mb-2">India (Global HQ)</p>
                        <p className="text-sm text-gray-400">hello@rivixo.ai</p>
                        <p className="text-sm text-gray-400">+91 7037148779</p>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-gray-600 font-bold">
                    <p>© 2025 RIVIXO.AI. All Rights Reserved.</p>
                    <p className="mt-2 md:mt-0">Designed & Developed by RIVIXO</p>
                </div>
            </div>
            
            
            <div className="flex justify-center mt-12 select-none pointer-events-none opacity-70">
                <h1 className="text-[18vw] leading-none font-black text-white tracking-tighter">RIVIXO.AI</h1>
            </div>
        </footer>
    );
};

export default Footer;
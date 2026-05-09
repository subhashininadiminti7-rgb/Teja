import { useState } from "react";
import logo from "../assets/ruce.jpeg"; // మీ అసెట్స్ నుండి లోగో

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // నావిగేషన్ లింక్స్ మరియు వాటి IDలు
  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Stats", href: "#stats" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed w-full top-0 z-[100] bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Section */}
          <div className="flex items-center group cursor-pointer">
            <img 
              className="h-12 w-auto transition-transform duration-300 group-hover:rotate-6" 
              src={logo} 
              alt="NSS Logo" 
            />
            <div className="ml-3">
              <span className="block text-xl font-black text-gray-900 leading-none">NSS</span>
              <span className="text-[10px] font-bold text-blue-600 tracking-[0.2em] uppercase">Teja Project</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-gray-200"
            >
              Join Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`h-0.5 w-full bg-current rounded-full transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                <span className={`h-0.5 w-full bg-current rounded-full transition-all ${isOpen ? "opacity-0" : ""}`}></span>
                <span className={`h-0.5 w-full bg-current rounded-full transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div 
        className={`md:hidden absolute w-full bg-white border-b border-gray-100 shadow-2xl transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-10 flex flex-col gap-6 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-black text-gray-800 hover:text-blue-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="mt-4 bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg active:scale-95 transition-transform">
            Get Started Now
          </button>
        </div>
      </div>
    </nav>
  );
}
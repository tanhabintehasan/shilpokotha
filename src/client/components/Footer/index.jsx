import React from "react";
import { Link } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0a0a0a] pt-16 pb-8 px-6 border-t border-white/5 overflow-hidden">
      
      {/* --- BACKGROUND DECORATION (ALPANA) --- */}
      <div className="absolute top-[-50px] right-[-50px] opacity-10 pointer-events-none select-none">
        <svg width="400" height="400" viewBox="0 0 100 100" fill="none" stroke="white">
          <circle cx="50" cy="50" r="45" strokeWidth="0.2" strokeDasharray="1 1" />
          <circle cx="50" cy="50" r="35" strokeWidth="0.5" />
          {[...Array(12)].map((_, i) => (
            <path
              key={i}
              d="M50 5 L53 25 L47 25 Z"
              transform={`rotate(${i * 30} 50 50)`}
              strokeWidth="0.3"
              fill="white"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        
        {/* --- COLUMN 1: BRAND --- */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="mb-4">
            <img
              src="/logo.png"
              alt="Shilpokotha Logo"
              className="h-16 w-auto object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/200x80?text=SHILPOKOTHA";
              }}
            />
          </div>

          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Authentic Bangladeshi Handicrafts. <br />
            <span className="italic font-serif text-white/50 block mt-2">
              "Rooted in tradition, crafted with love."
            </span>
          </p>

          <div className="flex flex-wrap gap-4 mt-8 text-sm text-gray-300">
            <Link to="/about" className="hover:text-white">About us</Link>
            <Link to="/blog" className="hover:text-white">Our journal</Link>
            <Link to="/shop" className="hover:text-white">Shop</Link>
          </div>
        </div>

        {/* --- COLUMN 2: CONTACT INFO --- */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-8 border-b-2 border-[#ea304c] pb-2">
            Get in Touch
          </h4>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li><Link to="/help-center" className="hover:text-white">Help centre</Link></li>
            <li><Link to="/order-tracking" className="hover:text-white">Order tracking</Link></li>
            <li><Link to="/shipping-returns" className="hover:text-white">Shipping & returns</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact information</Link></li>
          </ul>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-8 border-b-2 border-[#ea304c] pb-2">Store information</h4>
          <p className="text-gray-400 text-sm mb-5">Browse the collection and test checkout. Live ordering is not connected yet.</p>
          <div className="flex gap-4 text-gray-300 text-sm"><Link to="/privacy">Privacy</Link><Link to="/terms">Store terms</Link></div>
        </div>
      </div>

      {/* --- FOOTER BOTTOM --- */}
      <div className="border-t border-white/5 mt-16 pt-8 relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] text-center md:text-left">
            © {currentYear} Handcrafted by{" "}
            <span className="text-[#ea304c] font-medium">Tanha Binte Hasan</span>
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
          >
            Back to top 
            <FaArrowUp className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

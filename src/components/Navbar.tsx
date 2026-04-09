import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-[12px] border-b border-white/[0.06] ${
        scrolled ? "bg-[#0A0F1E]/90 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-lg font-bold text-[#F8FAFC]" style={{ fontFamily: "'Poppins', 'Inter', sans-serif" }}>
          Ganesh<span className="text-[#6366F1]">Patil</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="#" className="navbar-cta-btn inline-flex items-center px-5 py-2 rounded-lg text-sm font-semibold text-white">
            Book a Call
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#F8FAFC]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0F1E]/95 backdrop-blur-[12px] border-t border-white/[0.06] px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#" className="navbar-cta-btn block text-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Book a Call
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

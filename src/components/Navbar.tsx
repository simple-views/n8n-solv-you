import { useState, useEffect } from "react";
import { Menu, X, Calendar } from "lucide-react";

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-[12px] border-b ${
        scrolled ? "py-3" : "py-5"
      }`}
      style={{
        backgroundColor: scrolled ? "rgba(10,15,30,0.85)" : "transparent",
        borderBottomColor: "rgba(255,255,255,0.06)",
        borderBottomWidth: "0.5px",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-lg font-bold font-display" style={{ color: "#F8FAFC" }}>
          Ganesh<span style={{ color: "#6366F1" }}>Patil</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm transition-colors duration-200"
              style={{ color: "#94A3B8", fontSize: "14px" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F8FAFC")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#94A3B8")}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-250"
            style={{
              background: "linear-gradient(135deg, #2563EB, #6366F1)",
              color: "#F8FAFC",
              padding: "8px 18px",
              borderRadius: "8px",
              fontSize: "14px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 18px rgba(99,102,241,0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <Calendar className="h-4 w-4" />
            Book a Call
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          style={{ color: "#F8FAFC" }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden px-6 py-6 space-y-4 backdrop-blur-[12px]"
          style={{
            backgroundColor: "rgba(10,15,30,0.95)",
            borderTop: "0.5px solid rgba(255,255,255,0.06)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block transition-colors"
              style={{ color: "#94A3B8" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="block text-center font-semibold"
            style={{
              background: "linear-gradient(135deg, #2563EB, #6366F1)",
              color: "#F8FAFC",
              padding: "12px 20px",
              borderRadius: "8px",
            }}
          >
            Book a Call
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

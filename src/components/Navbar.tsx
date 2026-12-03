import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoNav from "@/assets/gpflowai-nav.png.asset.json";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
];

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md border-b border-primary-foreground/10 py-3"
          : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex shrink-0 items-center" aria-label="GPFlowAI home">
          <img
            src={logoNav.url}
            alt="GPFlowAI"
            className="h-9 w-auto object-contain md:h-10"
          />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link text-sm text-primary-foreground/70 hover:text-primary-foreground"
            >
              {link.label}
            </a>
          ))}
          <Button
            size="sm"
            className="cta-gradient text-accent-foreground border-0 transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--accent)/0.4)] hover:-translate-y-0.5"
            onClick={scrollToContact}
          >
            Request a Call
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          className="md:hidden bg-primary/98 backdrop-blur-md border-t border-primary-foreground/10 px-6 py-6 space-y-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button
            className="w-full cta-gradient text-accent-foreground border-0"
            onClick={() => {
              setMobileOpen(false);
              scrollToContact();
            }}
          >
            Request a Call
          </Button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;

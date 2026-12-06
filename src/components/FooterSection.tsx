import { Linkedin, ArrowUpRight, ArrowUp } from "lucide-react";
import logoFull from "@/assets/gpflowai-full.png.asset.json";

const FooterSection = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden border-t border-cyan-500/15 pt-14 pb-20 md:pb-12"
      style={{ background: "#020617" }}
    >
      {/* Top glowing hairline divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-3xl h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      {/* Subtle ambient glow */}
      <div
        className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: "rgba(6, 182, 212, 0.08)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
            <img
              src={logoFull.url}
              alt="GPFlowAI — AI Automation for Business Growth"
              className="h-20 w-auto max-w-full object-contain md:h-24"
            />
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Custom, Done-for-you AI-powered customer support across WhatsApp, Website Chat, and Email.
            </p>
          </div>

          {/* Right side: LinkedIn CTA + Back to Top */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href="https://www.linkedin.com/in/patil-ganeshds/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-medium text-slate-200 border border-cyan-400/25 bg-white/[0.03] hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.08)] hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]"
            >
              <Linkedin className="h-4 w-4 text-cyan-400" />
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium text-slate-400 border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:text-white transition-all duration-200 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} GPFlowAI. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Built by Ganesh Patil • Maharashtra, India</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

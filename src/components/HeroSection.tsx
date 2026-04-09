import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";

const typewriterTexts = [
  "Email & Support Automation",
  "Repetitive Task Elimination",
  "Customer Query Resolution",
];

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typewriterTexts[textIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
          if (charIndex + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayText(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
          if (charIndex <= 1) {
            setIsDeleting(false);
            setTextIndex((i) => (i + 1) % typewriterTexts.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0F1E]">
      {/* Dot grid background */}
      <div className="dot-grid-bg absolute inset-0" />
      {/* Radial fade overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0A0F1E_80%)]" />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 xl:px-32 pt-28 pb-20 max-w-4xl mx-auto text-center">
        {/* Title Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[13px] font-medium mb-8 border border-[rgba(99,102,241,0.5)] bg-[rgba(99,102,241,0.1)] text-[#818CF8]">
          <span className="badge-pulse-dot w-2 h-2 rounded-full bg-[#6366F1] inline-block" />
          AI Automation Builder
        </div>

        {/* Headline */}
        <h1 className="text-[38px] md:text-[48px] lg:text-[60px] xl:text-[72px] font-bold leading-[1.1] mb-6 text-[#F8FAFC]" style={{ fontFamily: "'Poppins', 'Inter', sans-serif" }}>
          I Automate Your{" "}
          <span className="hero-gradient-text">
            {displayText}
            <span className="typewriter-cursor">|</span>
          </span>
          <br />
          So You Focus on Growth
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-[#94A3B8] max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop wasting hours on repetitive emails and missed customer queries.
          I build custom automation workflows that save time, reduce errors, and
          keep your business running smoothly — without expensive SaaS tools.
        </p>

        {/* Single CTA */}
        <div className="flex flex-col items-center gap-3">
          <button className="hero-cta-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] text-base font-semibold text-white">
            <Calendar className="h-5 w-5" />
            Book a Free Strategy Call →
          </button>
          <span className="text-xs text-[#94A3B8]">
            No pitch. Just a real conversation about your workflow.
          </span>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
        <ChevronDown className="h-5 w-5 text-[#94A3B8] scroll-bounce" />
        <span className="text-xs text-[#94A3B8]">See my work</span>
      </div>
    </section>
  );
};

export default HeroSection;

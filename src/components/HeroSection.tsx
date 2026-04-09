import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";

/* ── Typewriter Hook ── */
const useTypewriter = (text: string, speed = 30) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return { displayed, done };
};

/* ── Workflow Card ── */
const WorkflowCard = () => {
  return (
    <div
      className="workflow-card hidden lg:block relative"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.10)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "16px",
        padding: "20px 24px",
        borderLeft: "3px solid #6366F1",
        maxWidth: "320px",
        width: "100%",
      }}
    >
      {/* Glow on left border */}
      <div
        className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full animate-pulse-glow"
        style={{ background: "#6366F1", boxShadow: "0 0 12px rgba(99,102,241,0.6)" }}
      />

      <div className="flex items-center gap-2 mb-3">
        <span className="text-base">⚡</span>
        <span className="text-sm font-semibold" style={{ color: "#F8FAFC" }}>
          Latest Automation
        </span>
      </div>
      <p className="text-xs mb-4" style={{ color: "#94A3B8" }}>
        Email → Classify → Reply
      </p>

      <div
        className="w-full mb-3"
        style={{ height: "1px", background: "rgba(255,255,255,0.08)" }}
      />

      {/* Animated Nodes */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-1">
          <span className="workflow-node node-1 inline-block rounded-full" style={{ width: 12, height: 12 }} />
          <span className="text-xs" style={{ color: "#94A3B8" }}>Node 1</span>
        </div>
        <span className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>→</span>
        <div className="flex items-center gap-1">
          <span className="workflow-node node-2 inline-block rounded-full" style={{ width: 12, height: 12 }} />
          <span className="text-xs" style={{ color: "#94A3B8" }}>Node 2</span>
        </div>
        <span className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>→</span>
        <span className="workflow-check text-sm">✓</span>
      </div>

      <p className="text-xs" style={{ color: "#6366F1" }}>
        Running workflow...
      </p>
    </div>
  );
};

/* ── Hero Section ── */
const HeroSection = () => {
  const subtext =
    "I design AI-powered automation workflows that handle emails, queries, and repetitive tasks — so you wake up to work already done.";
  const { displayed, done } = useTypewriter(subtext, 25);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#0A0F1E" }}
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 hero-dot-grid" />
      {/* Radial fade overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, #0A0F1E 75%)",
        }}
      />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 xl:px-32 pt-28 pb-20">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="flex-[3] text-center lg:text-left">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 mb-6"
              style={{
                border: "1px solid rgba(99,102,241,0.5)",
                background: "rgba(99,102,241,0.1)",
                borderRadius: "999px",
                padding: "4px 14px",
                fontSize: "13px",
                color: "#818CF8",
              }}
            >
              <span className="badge-pulse-dot inline-block rounded-full" style={{ width: 8, height: 8, background: "#6366F1" }} />
              AI Automation Builder
            </div>

            {/* Headline */}
            <h1
              className="font-display font-extrabold leading-[1.1] mb-6"
              style={{ fontSize: "clamp(38px, 5vw, 64px)" }}
            >
              <span style={{ color: "#F8FAFC" }}>Your Business Runs</span>
              <br />
              <span
                className="inline-block"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #A78BFA)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Without You
              </span>
              <br />
              <span style={{ color: "#F8FAFC" }}>Lifting a Finger.</span>
            </h1>

            {/* Subheadline with typewriter */}
            <p
              className="mb-10"
              style={{
                fontSize: "17px",
                color: "#94A3B8",
                maxWidth: "520px",
                lineHeight: 1.7,
                minHeight: "5em",
              }}
            >
              {displayed}
              {!done && (
                <span
                  className="inline-block w-[2px] h-[1em] ml-0.5 align-text-bottom animate-blink"
                  style={{ background: "#6366F1" }}
                />
              )}
            </p>

            {/* CTA */}
            <div className="flex flex-col items-center lg:items-start gap-3">
              <a
                href="#"
                className="hero-cta-btn inline-flex items-center gap-2 font-semibold transition-all duration-250"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #6366F1)",
                  color: "#F8FAFC",
                  padding: "14px 28px",
                  borderRadius: "10px",
                  fontSize: "16px",
                }}
              >
                <Calendar className="h-5 w-5" />
                Book a Free Strategy Call →
              </a>
              <span style={{ fontSize: "12px", color: "#94A3B8" }}>
                No pitch. Just a real conversation about your workflow.
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex-[2] flex justify-center lg:justify-end lg:pt-12">
            <WorkflowCard />
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
        <ChevronDown
          className="h-5 w-5 animate-scroll-bounce"
          style={{ color: "#94A3B8" }}
        />
        <span style={{ fontSize: "12px", color: "#94A3B8" }}>See my work</span>
      </div>
    </section>
  );
};

export default HeroSection;

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemsSection from "@/components/ProblemsSection";
import SolutionSection from "@/components/SolutionSection";
import ServicesSection from "@/components/ServicesSection";
import WorkflowSection from "@/components/WorkflowSection";
import PortfolioSection from "@/components/PortfolioSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import FooterSection from "@/components/FooterSection";

const SectionDivider = ({ accent = "rgba(14,165,233,0.08)", lineColor = "rgba(14,165,233,0.3)" }: { accent?: string; lineColor?: string }) => (
  <div className="relative h-16 md:h-24 overflow-hidden" style={{ background: "#020617" }}>
    {/* Central glow */}
    <div
      className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[800px] h-[120px] rounded-full blur-3xl"
      style={{ background: `radial-gradient(ellipse, ${accent}, transparent 70%)` }}
    />
    {/* Thin horizontal glowing line */}
    <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-full max-w-4xl h-[1px] px-20">
      <div
        className="w-full h-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${lineColor}, transparent)`,
        }}
      />
    </div>
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen" style={{ background: "#020617" }}>
      <Navbar />
      <HeroSection />
      <SectionDivider
        from="transparent"
        to="#020617"
        accent="rgba(249,115,22,0.06)"
      />
      <ProblemsSection />
      <SectionDivider
        from="#020617"
        to="#020617"
        accent="rgba(14,165,233,0.08)"
      />
      <SolutionSection />
      <SectionDivider
        from="#020617"
        to="#020617"
        accent="rgba(14,165,233,0.06)"
      />
      <ServicesSection />
      <WorkflowSection />
      <div id="portfolio">
        <PortfolioSection />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <CTASection />
      <FooterSection />
    </div>
  );
};

export default Index;

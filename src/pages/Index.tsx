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

const SectionDivider = ({ from = "transparent", to = "transparent", accent = "rgba(14,165,233,0.08)" }: { from?: string; to?: string; accent?: string }) => (
  <div className="relative h-24 md:h-32 overflow-hidden" style={{ background: from }}>
    <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${from}, ${to})` }} />
    <div
      className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[600px] h-[200px] rounded-full blur-3xl"
      style={{ background: `radial-gradient(ellipse, ${accent}, transparent 70%)` }}
    />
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

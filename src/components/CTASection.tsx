import { Calendar, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

const CTASection = () => {
  return (
    <section className="section-padding hero-gradient relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent/10 blur-[100px] rounded-full" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-primary-foreground mb-4">
            Ready to Automate?
          </h2>
          <p className="text-lg text-primary-foreground/60 mb-10 max-w-xl mx-auto">
            Book a free 15-minute consultation. I'll listen to your challenges and show you
            exactly how automation can help — no strings attached.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="cta-gradient text-accent-foreground border-0 px-8 py-6 text-base font-semibold hover:opacity-90 transition-opacity">
              <Calendar className="mr-2 h-5 w-5" />
              Book a Call
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-base">
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Me
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;

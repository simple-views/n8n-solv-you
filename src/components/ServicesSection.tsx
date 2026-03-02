import { Mail, Headphones, CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    icon: Mail,
    title: "Email Automation",
    description: "End-to-end email workflow automation that handles your communication on autopilot.",
    features: [
      "Smart auto-replies based on content",
      "Scheduled follow-up sequences",
      "Real-time notifications & alerts",
      "Integration with Gmail, Sheets, Forms & more",
    ],
  },
  {
    icon: Headphones,
    title: "Customer Support Automation",
    description: "A complete support system that ensures no customer query goes unanswered.",
    features: [
      "Automatic ticket creation from emails",
      "Intelligent query routing",
      "Customer message tracking & history",
      "Status notifications to customers",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Services</span>
            <h2 className="section-heading mt-3 text-foreground">What I Can Do for You</h2>
            <p className="section-subheading mt-4 mx-auto">
              Two core services designed to eliminate manual work and keep your business running smoothly.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.15}>
              <div className="card-elevated p-8 md:p-10 h-full group">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                  <service.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

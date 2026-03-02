import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    title: "Email Automation for Small Business",
    problem: "A retail business was spending 3+ hours daily replying to order inquiries manually.",
    solution: "Built an automated email workflow using n8n — auto-replies to order queries, follow-up reminders, and delivery notifications.",
    result: "Reduced email response time by 90% and freed up 15+ hours per week.",
    tags: ["Email", "n8n", "Gmail", "Google Sheets"],
  },
  {
    title: "Customer Support Workflow",
    problem: "A service company had no tracking system — customer complaints were getting lost in inboxes.",
    solution: "Created an automated support pipeline: emails auto-converted to tickets, routed to the right person, with status updates sent to customers.",
    result: "Zero missed queries. Average resolution time dropped from 48 hours to 6 hours.",
    tags: ["Support", "n8n", "Ticketing", "Notifications"],
  },
];

const PortfolioSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Portfolio</span>
            <h2 className="section-heading mt-3 text-foreground">Real-World Results</h2>
            <p className="section-subheading mt-4 mx-auto">
              Here's how automation has transformed real businesses.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <div className="card-elevated overflow-hidden h-full">
                {/* Header bar */}
                <div className="h-2 cta-gradient" />
                <div className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">{project.title}</h3>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-destructive uppercase tracking-wider">Problem</span>
                      <p className="text-sm text-muted-foreground mt-1">{project.problem}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider">Solution</span>
                      <p className="text-sm text-muted-foreground mt-1">{project.solution}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider">Result</span>
                      <p className="text-sm text-foreground font-medium mt-1">{project.result}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

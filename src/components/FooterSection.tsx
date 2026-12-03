import { Linkedin, Mail, MessageCircle } from "lucide-react";
import logoFull from "@/assets/gpflowai-full.png.asset.json";

const FooterSection = () => {
  return (
    <footer className="section-padding py-12 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex justify-center md:justify-start">
            <img
              src={logoFull.url}
              alt="GPFlowAI — AI Automation for Business Growth"
              className="h-24 w-auto max-w-full object-contain md:h-28"
            />
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:your@email.com"
              className="flex items-center gap-2 text-primary-foreground/60 hover:text-accent transition-colors text-sm"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">your@email.com</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-primary-foreground/60 hover:text-accent transition-colors text-sm"
            >
              <Linkedin className="h-4 w-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-primary-foreground/60 hover:text-accent transition-colors text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/30 text-xs">
            © {new Date().getFullYear()} Ganesh Patil. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

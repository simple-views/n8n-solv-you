import { Calendar, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

const CTASection = () => {
  return (
    <section className="section-padding hero-gradient relative overflow-hidden">
      {/* Animated glows */}
      <motion.div
        className="absolute w-[400px] h-[300px] bg-accent/10 blur-[100px] rounded-full"
        animate={{
          x: ["-50%", "-30%", "-50%"],
          y: ["0%", "-20%", "0%"],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "0", left: "50%" }}
      />
      <motion.div
        className="absolute w-[300px] h-[200px] bg-accent/5 blur-[80px] rounded-full"
        animate={{
          x: ["0%", "30%", "0%"],
          y: ["0%", "20%", "0%"],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: "10%", right: "10%" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-primary-foreground mb-4"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Ready to Automate?
          </motion.h2>
          <p className="text-lg text-primary-foreground/75 mb-10 max-w-xl mx-auto leading-relaxed">
            Book a free 15-minute consultation. I'll listen to your challenges and show you
            exactly how automation can help — no strings attached.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              whileHover="hover"
              initial="rest"
              animate="rest"
              variants={{ rest: { scale: 1, y: 0 }, hover: { scale: 1.04, y: -2 } }}
              whileTap={{ scale: 0.97 }}
            >
              <Button
                size="lg"
                className="cta-gradient text-accent-foreground border-0 px-8 py-6 text-base font-semibold transition-all duration-300 hover:shadow-[0_10px_40px_hsl(var(--accent)/0.45)]"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book a Call
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 px-8 py-6 text-base transition-all duration-300"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Me
              </Button>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;

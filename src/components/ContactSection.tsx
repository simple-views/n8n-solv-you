import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import ScrollReveal from "./ScrollReveal";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a short message").max(2000),
});

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        if (i.path[0]) fieldErrors[i.path[0] as string] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    const { error } = await supabase
      .from("contact_submissions")
      .insert({
        name: result.data.name,
        email: result.data.email,
        message: result.data.message,
      });
    setLoading(false);

    if (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again or message me on WhatsApp.",
        variant: "destructive",
      });
      return;
    }

    setSent(true);
    setForm({ name: "", email: "", message: "" });
    toast({ title: "Message sent!", description: "I'll get back to you shortly." });
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ background: "#020617" }}>
      {/* Ambient glows */}
      <motion.div
        className="absolute -top-20 left-1/4 w-[500px] h-[400px] rounded-full blur-[120px]"
        style={{ background: "rgba(14,165,233,0.08)" }}
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-20 right-1/4 w-[400px] h-[300px] rounded-full blur-[100px]"
        style={{ background: "rgba(168,85,247,0.06)" }}
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-10">
            <motion.div
              className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-medium border"
              style={{
                background: "rgba(14,165,233,0.08)",
                borderColor: "rgba(14,165,233,0.25)",
                color: "#7dd3fc",
              }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Get in touch
            </motion.div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-3">
              Send Me a Message
            </h2>
            <p className="text-white/75 max-w-md mx-auto leading-relaxed">
              Tell me about your business and what you want to automate. I read every message myself.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <motion.form
            onSubmit={handleSubmit}
            className="relative rounded-2xl p-6 md:p-8 border backdrop-blur-md"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
              borderColor: "rgba(255,255,255,0.08)",
              boxShadow: "0 20px 60px -20px rgba(14,165,233,0.15)",
            }}
            whileHover={{ borderColor: "rgba(14,165,233,0.25)" }}
            transition={{ duration: 0.3 }}
          >
            {sent && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-5 flex items-center gap-2 px-4 py-3 rounded-lg border"
                style={{
                  background: "rgba(34,197,94,0.08)",
                  borderColor: "rgba(34,197,94,0.25)",
                  color: "#86efac",
                }}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm">Got it! I'll reply soon.</span>
              </motion.div>
            )}

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white/80 text-sm">Name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  maxLength={100}
                  className="input-glow bg-white/5 border-white/10 text-white placeholder:text-white/40 transition-all duration-200"
                />
                {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white/80 text-sm">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  maxLength={255}
                  className="input-glow bg-white/5 border-white/10 text-white placeholder:text-white/40 transition-all duration-200"
                />
                {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
              </div>
            </div>

            <div className="space-y-2 mb-5">
              <Label htmlFor="message" className="text-white/80 text-sm">Message</Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me what you want to automate..."
                rows={5}
                maxLength={2000}
                className="input-glow bg-white/5 border-white/10 text-white placeholder:text-white/40 resize-none transition-all duration-200"
              />
              {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                disabled={loading}
                className="w-full cta-gradient text-accent-foreground border-0 py-6 text-base font-semibold hover:opacity-90 transition-opacity"
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>
                ) : (
                  <><Send className="mr-2 h-4 w-4" /> Send Message</>
                )}
              </Button>
            </motion.div>
          </motion.form>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;

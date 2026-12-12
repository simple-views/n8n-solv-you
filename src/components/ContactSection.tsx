import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, CheckCircle2, MessageCircle, Clock, RotateCcw } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { submitInquiry } from "@/lib/inquirySubmission";
import ScrollReveal from "./ScrollReveal";

const SERVICE_OPTIONS = [
  "WhatsApp Support",
  "Email Automation",
  "Website Support",
  "Custom Workflow",
];

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(25).optional(),
  message: z.string().trim().max(2000).optional(),
});

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    services: string[];
  } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSubmitError(null);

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

    try {
      await submitInquiry({
        name: result.data.name,
        email: result.data.email,
        phone: result.data.phone || "",
        services: selectedServices,
        requirement: result.data.message || "",
        source: "gpflowai-website",
      });
    } catch {
      setSubmitError("I couldn't send your inquiry right now. Please try again or reach out directly.");
      setLoading(false);
      return;
    }

    const servicesText =
      selectedServices.length > 0 ? selectedServices.join(", ") : "General Automation";
    const formattedMessage = [
      `Services: ${servicesText}`,
      result.data.phone ? `Phone/WhatsApp: ${result.data.phone}` : null,
      result.data.message ? `Details: ${result.data.message}` : "Details: (Not provided)",
    ]
      .filter(Boolean)
      .join("\n");

    let savedCopy = false;
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        name: result.data.name,
        email: result.data.email,
        message: formattedMessage,
      });
      savedCopy = !error;
    } catch {
      savedCopy = false;
    }

    setSubmittedInfo({
      name: result.data.name,
      services: selectedServices,
    });
    setForm({ name: "", email: "", phone: "", message: "" });
    setSelectedServices([]);
    setLoading(false);
    toast({
      title: "Inquiry received!",
      description: savedCopy
        ? "I'll get back to you within 24 hours."
        : "Your inquiry was delivered, but a saved copy couldn't be added to the admin inbox.",
    });
  };

  const resetForm = () => {
    setSubmittedInfo(null);
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Ambient glows */}
      <motion.div
        className="absolute -top-20 left-1/4 w-[500px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(14,165,233,0.09)" }}
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-20 right-1/4 w-[400px] h-[300px] rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(99,102,241,0.07)" }}
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-10">
            <motion.div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full text-xs font-semibold uppercase tracking-wider border"
              style={{
                background: "rgba(14,165,233,0.08)",
                borderColor: "rgba(14,165,233,0.25)",
                color: "#67e8f9",
              }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <MessageCircle className="h-3.5 w-3.5 text-cyan-400" />
              Get in Touch
            </motion.div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-3 tracking-tight">
              Let&apos;s Automate Your{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                Busywork
              </span>
            </h2>
            <p className="text-slate-300 max-w-lg mx-auto leading-relaxed text-sm md:text-base">
              Pick what you need below and share your details. I read every message myself—no pushy sales pitch.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            className="relative rounded-2xl overflow-hidden border backdrop-blur-xl"
            style={{
              background:
                "linear-gradient(145deg, rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.55))",
              borderColor: "rgba(14,165,233,0.2)",
              boxShadow: "0 20px 60px -20px rgba(14,165,233,0.2)",
            }}
          >
            {/* Top gradient accent line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />

            <div className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                {submittedInfo ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className="py-6 text-center space-y-5"
                  >
                    <div
                      className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(16,185,129,0.1))",
                        border: "1px solid rgba(34,197,94,0.35)",
                        boxShadow: "0 0 30px rgba(34,197,94,0.2)",
                      }}
                    >
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    </div>

                    <div className="space-y-3 max-w-md mx-auto">
                      <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                      <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                        Hi <span className="text-white font-semibold">{submittedInfo.name}</span>, got
                        your inquiry
                        {submittedInfo.services.length > 0 ? (
                          <>
                            {" "}
                            about{" "}
                            <span className="text-cyan-300 font-medium">
                              {submittedInfo.services.join(" & ")}
                            </span>
                          </>
                        ) : null}
                        . I review every message personally and will get back to you within 24 hours.
                      </p>
                      <p className="text-xs font-medium text-cyan-400 pt-1">
                        — Ganesh, GPFlowAI
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetForm}
                      className="mt-2 bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:text-white"
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    {/* Tappable Service Pills */}
                    <div className="space-y-2.5">
                      <Label className="text-slate-200 text-sm font-medium block">
                        What can I help you automate?{" "}
                        <span className="text-slate-400 font-normal">(Tap one or more)</span>
                      </Label>
                      <div className="flex flex-wrap gap-2.5">
                        {SERVICE_OPTIONS.map((service) => {
                          const active = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer"
                              style={{
                                background: active
                                  ? "linear-gradient(135deg, rgba(14,165,233,0.22), rgba(99,102,241,0.22))"
                                  : "rgba(255,255,255,0.04)",
                                border: active
                                  ? "1px solid rgba(56,189,248,0.6)"
                                  : "1px solid rgba(255,255,255,0.1)",
                                color: active ? "#e0f2fe" : "#cbd5e1",
                                boxShadow: active
                                  ? "0 0 18px rgba(14,165,233,0.2)"
                                  : "none",
                              }}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name & Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-slate-200 text-sm">
                          Name <span className="text-cyan-400">*</span>
                        </Label>
                        <Input
                          id="name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          maxLength={100}
                          className="input-glow bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/50 transition-all duration-200"
                        />
                        {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-slate-200 text-sm">
                          Email <span className="text-cyan-400">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          maxLength={255}
                          className="input-glow bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/50 transition-all duration-200"
                        />
                        {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Optional Phone / WhatsApp */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-slate-200 text-sm">
                        WhatsApp / Phone Number{" "}
                        <span className="text-slate-400 font-normal">(Optional)</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        maxLength={25}
                        className="input-glow bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/50 transition-all duration-200"
                      />
                    </div>

                    {/* Optional Requirement Box */}
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-slate-200 text-sm">
                        Tell me about your requirement{" "}
                        <span className="text-slate-400 font-normal">(Optional)</span>
                      </Label>
                      <Textarea
                        id="message"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="e.g., We get too many repetitive WhatsApp inquiries, or our inbox is a mess and leads get missed..."
                        rows={4}
                        maxLength={2000}
                        className="input-glow bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/50 resize-none transition-all duration-200"
                      />
                      {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
                    </div>

                    {submitError && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                      >
                        {submitError}
                      </p>
                    )}

                    {/* Submit Button */}
                    <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full py-6 text-base font-semibold text-white border-0 rounded-xl transition-all duration-300 cursor-pointer"
                        style={{
                          background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                          boxShadow: "0 0 28px rgba(14,165,233,0.25)",
                        }}
                      >
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" /> Send Inquiry
                          </>
                        )}
                      </Button>
                    </motion.div>

                    {/* Trust micro-copy */}
                    <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
                      <Clock className="h-3.5 w-3.5 text-cyan-400" />
                      <span>I read every message myself • Usually replies within 24 hours</span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;

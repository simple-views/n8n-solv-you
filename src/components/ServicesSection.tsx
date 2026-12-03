import {
  MessageSquare,
  Mail,
  Database,
  BellRing,
  Play,
  CheckCircle2,
  Users,
  Sparkles,
  FileCheck,
  Clock,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface Feature {
  keyword: string;
  detail: string;
  icon: typeof MessageSquare;
}

interface ServiceData {
  icon: typeof MessageSquare;
  badge: string;
  title: string;
  description: string;
  features: Feature[];
  videoId?: string;
  stats: { value: string; label: string }[];
  cta: string;
}

const services: ServiceData[] = [
  {
    icon: MessageSquare,
    badge: "WhatsApp • Web • Both",
    title: "24/7 Support & Lead Qualification (WhatsApp or Web)",
    description:
      "Handles customer questions 24/7 on WhatsApp, your website, or both—built around whichever channel your customers actually use. It understands and replies naturally in multiple languages using only your approved business details, qualifies serious buyers, and escalates urgent or custom requests straight to you or your team.",
    features: [
      {
        keyword: "Built for Your Preferred Channel",
        detail:
          "Deploy on WhatsApp, your website, or both—tailored strictly to how your customers reach out.",
        icon: Sparkles,
      },
      {
        keyword: "Natural Multilingual Replies",
        detail:
          "Understands and responds naturally in multiple languages using only your approved business information—covering pricing, details, location, and availability.",
        icon: CheckCircle2,
      },
      {
        keyword: "Smart Qualification & Human Handoff",
        detail:
          "Collects buyer requirements automatically and escalates custom quote requests or urgent issues directly to you or your team with full context.",
        icon: Users,
      },
    ],
    videoId: "C2uvwfV37mU",
    stats: [
      { value: "24/7", label: "Instant Replies" },
      { value: "Multi", label: "Languages" },
      { value: "Flexible", label: "WhatsApp / Web" },
    ],
    cta: "See How It Works",
  },
  {
    icon: Mail,
    badge: "Smart Inbox Triage",
    title: "Email Triage, Auto-Replies & Routing",
    description:
      "Automatically handles your business inbox by sorting incoming emails, labeling and organizing messages, auto-replying to routine FAQs, and routing high-value leads or urgent requests straight to the right person.",
    features: [
      {
        keyword: "Automatic Sorting & Labeling",
        detail:
          "Separates incoming emails into clear buckets—high-value leads, FAQs, urgent support requests, or job applications and career inquiries—without manual sorting.",
        icon: FileCheck,
      },
      {
        keyword: "Instant Replies to Routine FAQs",
        detail:
          "Sends accurate, helpful answers to common questions right away so your team isn't stuck typing repetitive replies.",
        icon: Clock,
      },
      {
        keyword: "Direct Routing to the Right Person",
        detail:
          "Flags high-value leads or time-sensitive requests and routes them straight to the right team member or decision-maker.",
        icon: Users,
      },
    ],
    videoId: undefined,
    stats: [
      { value: "Auto", label: "Inbox Sorting" },
      { value: "Fast", label: "FAQ Replies" },
      { value: "Direct", label: "Lead Routing" },
    ],
    cta: "See How It Works",
  },
  {
    icon: Database,
    badge: "Google Sheets Sync",
    title: "Zero Manual Copy-Pasting & Data Sync",
    description:
      "Stops your team from manually copying details between WhatsApp, emails, forms, PDFs, and spreadsheets. Every customer inquiry, contact detail, and order or lead update is automatically extracted and logged cleanly into Google Sheets or your internal tracker without typos or missed entries.",
    features: [
      {
        keyword: "No More Copy-Paste Between Apps",
        detail:
          "Pulls names, contact details, and inquiry specifics automatically from incoming messages and emails instead of manual typing.",
        icon: FileCheck,
      },
      {
        keyword: "Clean Google Sheets Logging",
        detail:
          "Organizes every inquiry and lead into structured rows in one place so your team can track status and follow-ups easily.",
        icon: CheckCircle2,
      },
      {
        keyword: "Fewer Human Errors",
        detail:
          "Eliminates spelling mistakes, skipped entries, and scattered notes during busy hours.",
        icon: Sparkles,
      },
    ],
    videoId: undefined,
    stats: [
      { value: "0", label: "Copy-Paste Steps" },
      { value: "1 Sheet", label: "Clean Tracking" },
      { value: "Fewer", label: "Data Typos" },
    ],
    cta: "See How It Works",
  },
  {
    icon: BellRing,
    badge: "Follow-Ups & Alerts",
    title: "Automated Follow-Ups & Instant Team Alerts",
    description:
      "Keeps leads warm and your team informed without manual reminders—sending timely follow-up messages to pending inquiries and triggering instant WhatsApp or email notifications whenever a high-intent buyer needs a quote or personal callback.",
    features: [
      {
        keyword: "Timely Follow-Up Nudges",
        detail:
          "Follows up automatically on open inquiries so interested prospects don't go cold while your team is busy.",
        icon: Clock,
      },
      {
        keyword: "Instant High-Intent Alerts",
        detail:
          "Notifies you right away when a qualified buyer asks for pricing, availability, or a callback.",
        icon: BellRing,
      },
      {
        keyword: "Done-For-You Workflow Setup",
        detail:
          "Built and tuned around how your business actually follows up—no complicated software for your team to manage.",
        icon: CheckCircle2,
      },
    ],
    videoId: undefined,
    stats: [
      { value: "On-Time", label: "Follow-Ups" },
      { value: "Instant", label: "Team Alerts" },
      { value: "100%", label: "Done-For-You" },
    ],
    cta: "See How It Works",
  },
];

const ServiceCard = ({ service, index }: { service: ServiceData; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);

  return (
    <ScrollReveal delay={index * 0.12}>
      <motion.div
        className="group relative rounded-2xl overflow-hidden"
        whileHover="hover"
        initial="rest"
        animate="rest"
        variants={{
          rest: { y: 0 },
          hover: { y: -6 },
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Card body */}
        <div
          className="relative overflow-hidden rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(15, 23, 42, 0.82), rgba(15, 23, 42, 0.55))",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(14,165,233,0.16)",
          }}
        >
          {/* Animated border on hover */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(14,165,233,0.32) 0%, rgba(99,102,241,0.32) 50%, rgba(14,165,233,0.32) 100%)",
              padding: "1px",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "xor",
              WebkitMaskComposite: "xor",
            }}
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
          />

          {/* Inner glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at top left, rgba(14,165,233,0.13) 0%, transparent 55%)",
            }}
          />

          {/* Floating orb */}
          <motion.div
            className="absolute -top-24 -right-24 w-56 h-56 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
              filter: "blur(30px)",
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Top accent line */}
          <motion.div
            className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: index * 0.15 }}
          />

          {/* ===== COLLAPSED STATE ===== */}
          <div className="relative z-10 p-7 md:p-9 flex flex-col">
            {/* Icon + Badge */}
            <div className="flex items-center justify-between gap-3 mb-6">
              <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(14,165,233,0.16), rgba(99,102,241,0.1))",
                  boxShadow: "0 0 28px rgba(14,165,233,0.15)",
                  border: "1px solid rgba(14,165,233,0.22)",
                }}
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ duration: 0.25 }}
              >
                <service.icon className="h-6 w-6 text-cyan-400" strokeWidth={1.9} />
              </motion.div>

              <span
                className="text-xs font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(14,165,233,0.12), rgba(99,102,241,0.08))",
                  border: "1px solid rgba(14,165,233,0.22)",
                  color: "#67e8f9",
                }}
              >
                {service.badge}
              </span>
            </div>

            {/* Title — consistent height on desktop */}
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3.5 tracking-tight md:min-h-[4rem] flex items-start group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-blue-300 transition-all duration-300">
              {service.title}
            </h3>

            {/* Description — adds breathing room on shorter cards so stats align */}
            <p className="text-slate-300 leading-relaxed text-sm md:text-[0.95rem] md:min-h-[8.5rem] group-hover:text-slate-200 transition-colors duration-300">
              {service.description}
            </p>

            {/* Stats Row */}
            <div
              className="grid grid-cols-3 gap-2.5 mt-7 p-4 rounded-xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(14,165,233,0.06), rgba(99,102,241,0.04))",
                border: "1px solid rgba(14,165,233,0.12)",
              }}
            >
              {service.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-lg md:text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-[11px] md:text-xs text-slate-400 mt-0.5 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="mt-7 w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-semibold text-sm text-white transition-all duration-300 cursor-pointer"
              style={{
                background: expanded
                  ? "linear-gradient(135deg, rgba(14,165,233,0.18), rgba(99,102,241,0.14))"
                  : "linear-gradient(135deg, #0ea5e9, #6366f1)",
                border: expanded ? "1px solid rgba(14,165,233,0.35)" : "none",
                boxShadow: expanded ? "none" : "0 0 28px rgba(14,165,233,0.22)",
              }}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
            >
              {expanded ? "Hide Workflow Details" : service.cta}
              <motion.div
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ChevronDown className="h-4 w-4" />
              </motion.div>
            </motion.button>
          </div>

          {/* ===== EXPANDED STATE ===== */}
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="overflow-hidden"
              >
                <div className="px-7 md:px-9 pb-7 md:pb-9">
                  <div
                    className="rounded-2xl p-5 md:p-6 space-y-4"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(14,165,233,0.05), rgba(99,102,241,0.03))",
                      border: "1px solid rgba(14,165,233,0.14)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/30 to-transparent" />
                      <span className="text-[11px] font-semibold text-cyan-400 uppercase tracking-widest">
                        What’s Included
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-l from-cyan-500/30 to-transparent" />
                    </div>

                    {/* Feature list */}
                    <ul className="space-y-3">
                      {service.features.map((feature, fIndex) => (
                        <motion.li
                          key={feature.keyword}
                          className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-800/70"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.06 * fIndex }}
                        >
                          <div
                            className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{
                              background:
                                "linear-gradient(135deg, rgba(14,165,233,0.14), rgba(99,102,241,0.1))",
                              border: "1px solid rgba(14,165,233,0.22)",
                            }}
                          >
                            <feature.icon className="h-4 w-4 text-cyan-400" strokeWidth={2.1} />
                          </div>
                          <div>
                            <span className="font-semibold text-white text-sm block">
                              {feature.keyword}
                            </span>
                            <p className="text-slate-300 text-xs md:text-sm mt-0.5 leading-relaxed">
                              {feature.detail}
                            </p>
                          </div>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Video */}
                    {service.videoId && (
                      <motion.div
                        className="mt-4 rounded-xl overflow-hidden shadow-sm"
                        style={{ border: "1px solid rgba(14,165,233,0.22)" }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                      >
                        {playingVideo ? (
                          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                            <iframe
                              className="absolute inset-0 w-full h-full"
                              src={`https://www.youtube.com/embed/${service.videoId}?autoplay=1`}
                              title={service.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPlayingVideo(true)}
                            className="relative w-full group/video cursor-pointer block"
                          >
                            <img
                              src={`https://img.youtube.com/vi/${service.videoId}/hqdefault.jpg`}
                              alt={`${service.title} demo video`}
                              className="w-full aspect-video object-cover"
                            />
                            <div className="absolute inset-0 bg-[#020617]/60 flex items-center justify-center group-hover/video:bg-[#020617]/40 transition-colors duration-300">
                              <motion.div
                                className="w-14 h-14 rounded-full flex items-center justify-center"
                                style={{
                                  background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                                  boxShadow: "0 0 28px rgba(14,165,233,0.4)",
                                }}
                                whileHover={{ scale: 1.12 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Play className="h-6 w-6 text-white ml-0.5" fill="currentColor" />
                              </motion.div>
                            </div>
                            <span className="absolute bottom-3 left-3 text-xs font-medium text-white bg-[#020617]/75 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                              ▶ Watch Demo
                            </span>
                          </button>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </ScrollReveal>
  );
};

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-32 overflow-hidden"
      style={{ background: "#020617" }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[900px] h-[900px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(14,165,233,0.08) 0%, rgba(99,102,241,0.06) 40%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [0, 45, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
            top: "15%",
            left: "8%",
            filter: "blur(40px)",
          }}
          animate={{
            x: [0, 40, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute w-[250px] h-[250px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(14,165,233,0.10) 0%, transparent 70%)",
            bottom: "10%",
            right: "12%",
            filter: "blur(35px)",
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, -25, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14,165,233,0.5) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <motion.span
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Services
              </span>
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              What I Can Do{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                for You
              </span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              Done-for-you workflows built around how your business communicates—so inquiries get fast answers, leads stay organized, and routine tasks run on autopilot.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-start">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

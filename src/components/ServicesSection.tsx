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
      "Handles customer questions 24/7 on WhatsApp, your website, or both—built around whichever channel your customers actually use. It replies naturally in English, Hindi, or Marathi using only your approved business details, qualifies serious buyers, and escalates urgent or custom requests straight to you or your team.",
    features: [
      {
        keyword: "Built for Your Preferred Channel",
        detail:
          "Deploy on WhatsApp, your website, or connect both to the same workflow—tailored to your exact business requirements without paying for channels you don't need.",
        icon: Sparkles,
      },
      {
        keyword: "Instant Answers in 3 Languages",
        detail:
          "Responds naturally in English, Hindi, or Marathi using only your approved business information—covering pricing, details, location, and availability.",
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
      { value: "3 Lang", label: "EN • HI • MR" },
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
          "Separates incoming emails into clear buckets—new inquiries, routine questions, support requests, and urgent threads—without manual sorting.",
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
                "linear-gradient(135deg, rgba(14,165,233,0.32) 0%, rgba(99,102,241,0.32

"use client";

import { m } from "framer-motion";
import { Award, BookOpen, Brain, Globe, HelpCircle, TrendingUp, UserCheck } from "lucide-react";
import { staggerContainer, staggerItem, revealViewport, sectionReveal } from "@/lib/motion";

const features = [
  {
    icon: Award,
    title: "15+ Years of Experience",
    description: "Guiding students with proven teaching methods refined over years of classroom and online teaching experience across curricula.",
    badge: "01",
  },
  {
    icon: Brain,
    title: "Concept-Based Learning",
    description: "Building strong fundamentals through 3D models, analogies, and interactive problem solving instead of encouraging rote memorization.",
    badge: "02",
  },
  {
    icon: UserCheck,
    title: "Personalized Attention",
    description: "Small batches strictly capped at 5–8 students ensure every child receives the individual guidance and support they deserve.",
    badge: "03",
  },
  {
    icon: Globe,
    title: "International Teach Record",
    description: "Successfully teaching students from India, Singapore, Australia, China, the UK, and across multiple timezones effortlessly.",
    badge: "04",
  },
  {
    icon: BookOpen,
    title: "Multi-Board Expertise",
    description: "Specialized guidance for CBSE, ICSE, IB, IGCSE, and A-Level curricula with board-specific mock papers and structured study plans.",
    badge: "05",
  },
  {
    icon: TrendingUp,
    title: "Consistent Academic Success",
    description: "Helping students build confidence, master board-level writing, and achieve outstanding examination results year after year.",
    badge: "06",
  },
];

function FeatureCard({ feature, priority }: { feature: typeof features[0]; priority: "primary" | "secondary" | "supporting" }) {
  const Icon = feature.icon;
  const cardClass =
    priority === "primary"
      ? "glass-card-hero shadow-elevated ring-1 ring-accent/15"
      : priority === "secondary"
        ? "glass-card shadow-card"
        : "glass-card shadow-soft";

  return (
    <m.article
      variants={staggerItem}
      className={`group relative flex flex-col overflow-hidden p-8 transition-all duration-normal hover:-translate-y-1 hover:shadow-hover cursor-default ${cardClass}`}
    >
      <div className="pointer-events-none absolute -inset-px rounded-[var(--radius-card)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.12),transparent_70%)]" />

      <div className="relative z-10 flex h-full flex-col">
        <span className="absolute top-6 right-6 font-sans text-xs font-bold text-text-muted/40 group-hover:text-accent/40 transition-colors duration-normal">
          {feature.badge}
        </span>

        <div className="mb-6 flex size-12 items-center justify-center rounded-[1rem] bg-accent/5 text-accent border border-accent/10 transition-all duration-normal group-hover:scale-110 group-hover:bg-accent/10 group-hover:border-accent/20">
          <Icon className="size-5 transition-transform duration-normal group-hover:rotate-[15deg]" strokeWidth={2.2} />
        </div>

        <h3 className="font-sans text-lg font-bold text-text-primary transition-colors duration-normal group-hover:text-accent">
          {feature.title}
        </h3>

        <p className="mt-3 font-secondary text-[0.9rem] leading-relaxed text-text-secondary">
          {feature.description}
        </p>
      </div>
    </m.article>
  );
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="section-space bg-canvas relative overflow-hidden"
      aria-labelledby="why-choose-title"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute left-1/4 top-10 size-[32rem] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container-site relative z-10">

        <div className="max-w-3xl">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={sectionReveal}
          >
            <div className="mb-6 flex size-14 items-center justify-center rounded-[1.25rem] bg-accent/5 text-accent border border-accent/10 shadow-sm">
              <HelpCircle className="size-6" />
            </div>
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.15em] text-accent">Why Choose Us</p>
            <h2
              id="why-choose-title"
              className="mt-4 text-h2 font-extrabold tracking-tight text-text-primary"
            >
              Why Parents and Students Choose Ambeshwari
            </h2>
            <p className="mt-5 font-secondary text-body-lg text-text-muted leading-relaxed">
              Choosing the right teacher is one of the most important decisions in a student&apos;s academic journey. Our approach combines experience, patience, and concept-based learning to help every student perform at their best.
            </p>
          </m.div>
        </div>

        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              feature={feature}
              priority={idx === 0 ? "primary" : idx < 3 ? "secondary" : "supporting"}
            />
          ))}
        </m.div>

      </div>
    </section>
  );
}

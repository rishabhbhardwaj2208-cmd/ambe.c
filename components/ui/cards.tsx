"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { hoverLift } from "@/lib/motion";
import { cn } from "@/lib/utils";

type CardProps = ComponentPropsWithoutRef<typeof motion.article> & { children: ReactNode };

const cardBase = "rounded-card border border-line bg-white p-6 shadow-soft transition-shadow duration-normal hover:shadow-card sm:p-8";

export function GlassCard({ className, children, ...props }: CardProps) {
  return <motion.article whileHover={hoverLift} className={cn("glass-surface rounded-card p-6 sm:p-8", className)} {...props}>{children}</motion.article>;
}

export function StatisticCard({ value, label, className, ...props }: Omit<CardProps, "children"> & { value: string; label: string }) {
  return (
    <motion.article whileHover={hoverLift} className={cn(cardBase, className)} {...props}>
      <p className="text-h3 text-primary">{value}</p>
      <p className="mt-2 text-sm text-ink-muted">{label}</p>
    </motion.article>
  );
}

export function CourseCard({ eyebrow, title, description, className, ...props }: Omit<CardProps, "children"> & { eyebrow: string; title: string; description: string }) {
  return (
    <motion.article whileHover={hoverLift} className={cn(cardBase, className)} {...props}>
      <p className="text-caption font-semibold uppercase text-primary">{eyebrow}</p>
      <h3 className="mt-4 text-h3">{title}</h3>
      <p className="mt-3 text-body text-ink-muted">{description}</p>
    </motion.article>
  );
}

export function TestimonialCard({ quote, name, context, className, ...props }: Omit<CardProps, "children"> & { quote: string; name: string; context?: string }) {
  return (
    <motion.figure whileHover={hoverLift} className={cn(cardBase, className)} {...props}>
      <Quote aria-hidden="true" className="size-6 text-primary" strokeWidth={1.7} />
      <blockquote className="mt-5 text-body-lg text-ink">“{quote}”</blockquote>
      <figcaption className="mt-6 text-sm font-semibold">{name}{context && <span className="block pt-1 font-normal text-ink-muted">{context}</span>}</figcaption>
    </motion.figure>
  );
}

export function FAQCard({ question, children, className, ...props }: CardProps & { question: string }) {
  return (
    <motion.article whileHover={hoverLift} className={cn(cardBase, className)} {...props}>
      <h3 className="text-lg font-semibold">{question}</h3>
      <div className="mt-3 text-body text-ink-muted">{children}</div>
    </motion.article>
  );
}

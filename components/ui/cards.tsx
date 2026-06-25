"use client";

import { m } from "framer-motion";
import { Quote } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentPropsWithoutRef<typeof m.article> & { children: ReactNode };

const cardBase = "rounded-card border border-border bg-canvas p-6 shadow-soft transition-all duration-normal hover:shadow-card hover:-translate-y-0.5 sm:p-8";

export function GlassCard({ className, children, ...props }: CardProps) {
  return (
    <m.article
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 200, damping: 20 } }}
      className={cn("glass-surface rounded-card p-6 sm:p-8", className)}
      {...props}
    >
      {children}
    </m.article>
  );
}

export function StatisticCard({ value, label, className, ...props }: Omit<CardProps, "children"> & { value: string; label: string }) {
  return (
    <m.article
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 200, damping: 20 } }}
      className={cn(cardBase, className)}
      {...props}
    >
      <p className="text-h3 text-accent">{value}</p>
      <p className="mt-2 text-sm text-text-muted">{label}</p>
    </m.article>
  );
}

export function CourseCard({ eyebrow, title, description, className, ...props }: Omit<CardProps, "children"> & { eyebrow: string; title: string; description: string }) {
  return (
    <m.article
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 200, damping: 20 } }}
      className={cn(cardBase, className)}
      {...props}
    >
      <p className="text-[0.75rem] font-semibold uppercase text-accent">{eyebrow}</p>
      <h3 className="mt-4 text-h3">{title}</h3>
      <p className="mt-3 text-body text-text-muted">{description}</p>
    </m.article>
  );
}

export function TestimonialCard({ quote, name, context, className, ...props }: Omit<CardProps, "children"> & { quote: string; name: string; context?: string }) {
  return (
    <m.figure
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 200, damping: 20 } }}
      className={cn(cardBase, className)}
      {...props}
    >
      <Quote aria-hidden="true" className="size-6 text-accent" strokeWidth={1.7} />
      <blockquote className="mt-5 text-body-lg text-text-primary">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-6 text-sm font-semibold">{name}{context && <span className="block pt-1 font-normal text-text-muted">{context}</span>}</figcaption>
    </m.figure>
  );
}

export function FAQCard({ question, children, className, ...props }: CardProps & { question: string }) {
  return (
    <m.article
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 200, damping: 20 } }}
      className={cn(cardBase, className)}
      {...props}
    >
      <h3 className="text-lg font-semibold">{question}</h3>
      <div className="mt-3 text-body text-text-muted">{children}</div>
    </m.article>
  );
}

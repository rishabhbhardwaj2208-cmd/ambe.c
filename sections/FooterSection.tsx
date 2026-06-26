"use client";

import { Book, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { scrollToHash } from "@/lib/scroll";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },

  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export function FooterSection() {
  const navigateToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    scrollToHash(href);
  };

  return (
    <footer className="relative overflow-hidden border-t border-border/80 bg-surface section-gradient" aria-labelledby="footer-brand">
      <div className="pointer-events-none absolute inset-0 bg-[var(--gradient-footer)]" aria-hidden="true" />

      <div className="container-site relative z-10 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-button">
                <Book className="size-5" />
              </div>
              <span id="footer-brand" className="font-sans text-lg font-bold tracking-tight text-text-primary">
                Ambeshwari Ma&apos;am
              </span>
            </div>
            <p className="mt-5 max-w-md font-secondary text-[0.95rem] leading-[1.78] text-text-secondary">
              A premium educational experience built on trust, concept mastery, and personalized guidance.
              Empowering Class 9–12 students to excel in Science and Biology with confidence.
            </p>
            <p className="mt-4 text-sm font-medium text-text-muted">
              Trusted by hundreds of students across India and abroad.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-text-primary">Quick Links</h4>
            <ul className="mt-5 space-y-3.5" aria-label="Footer quick links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => navigateToSection(e, link.href)}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors duration-fast hover:text-accent"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5 opacity-0 transition-all duration-fast group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-text-primary">Contact</h4>
            <div className="mt-5 space-y-4">
              <a
                href="mailto:ambeshwari.com@gmail.com"
                className="glass-card flex items-center gap-3 p-4 transition-all duration-normal hover:shadow-elevated"
              >
                <Mail className="size-4 text-accent" />
                <span className="text-sm font-medium text-text-primary">ambeshwari.com@gmail.com</span>
              </a>
              <a
                href="https://wa.me/919650133369"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex items-center gap-3 p-4 transition-all duration-normal hover:shadow-elevated"
              >
                <MessageCircle className="size-4 text-accent" />
                <span className="text-sm font-medium text-text-primary">+91 9650133369</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/80 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-secondary text-xs text-text-muted">&copy; 2026 Ambeshwari.com. All Rights Reserved.</p>
          <p className="font-secondary text-xs text-text-muted">Concept-based learning. Calm confidence. Lasting results.</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { m } from "framer-motion";
import { Award, BookOpen, Globe, ShieldCheck } from "lucide-react";
import { staggerContainerFast, staggerItem } from "@/lib/motion";

const trustItems = [
  {
    icon: Award,
    text: "15+ Years Experience",
  },
  {
    icon: ShieldCheck,
    text: "100% Pass Rate",
  },
  {
    icon: BookOpen,
    text: "CBSE • ICSE • International Boards",
  },
  {
    icon: Globe,
    text: "Students Across Multiple Countries",
  },
];

export function TrustStrip() {
  return (
    <section
      className="relative overflow-hidden border-y border-border-subtle bg-white py-5"
      aria-label="Credentials Summary"
    >
      <div className="container-site relative z-10">
        <m.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-y-6 gap-x-14 text-sm font-medium text-text-muted md:justify-between"
        >
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <m.div
                key={idx}
                variants={staggerItem}
                className="flex items-center gap-3 transition-all duration-normal group cursor-default"
              >
                <div className="flex size-8 items-center justify-center rounded-[10px] bg-accent/5 text-accent shadow-sm border border-accent/10 transition-all duration-normal group-hover:scale-110 group-hover:bg-accent/10 group-hover:border-accent/20">
                  <Icon className="size-4" strokeWidth={2.5} />
                </div>
                <span className="font-secondary tracking-wide text-[0.8rem] sm:text-sm font-semibold text-text-muted transition-colors duration-normal group-hover:text-text-primary">
                  {item.text}
                </span>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}

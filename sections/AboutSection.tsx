"use client";

import { useState } from "react";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { GraduationCap, BrainCircuit, HeartHandshake, FileCheck } from "lucide-react";
import { staggerContainer, staggerItem, transitions, tabContent } from "@/lib/motion";

const coreValues = [
  {
    id: "concept",
    icon: BrainCircuit,
    title: "Concept-First",
    description: "Complex biology mechanisms are simplified using custom 3D visuals, analogies, and conceptual logic. We focus on 'understanding the science' rather than rote textbook memorization.",
  },
  {
    id: "attention",
    icon: HeartHandshake,
    title: "Personalized Support",
    description: "Every child is unique. Small batch sizes allow Ambeshwari Ma'am to monitor progress, adapt explanation methods, and answer individual doubts in real-time.",
  },
  {
    id: "feedback",
    icon: FileCheck,
    title: "Rigorous Feedback",
    description: "Structured worksheets, weekly exam-oriented test papers, and structured feedback sessions ensure that student writing skills are perfectly aligned with board expectations.",
  },
];

export function AboutSection() {
  const [activeTab, setActiveTab] = useState("concept");

  return (
    <section
      id="about"
      className="relative section-space bg-surface overflow-hidden"
      aria-labelledby="about-title"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -right-40 top-1/4 size-[40rem] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute -left-20 bottom-10 size-[30rem] rounded-full bg-purple-500/5 blur-[100px]" />
      </div>

      <div className="container-site relative z-10">
        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >

          <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 w-full">
            <m.div variants={staggerItem} className="relative w-full max-w-[18rem] sm:max-w-[26rem] lg:max-w-none mx-auto">
              <div className="glass-card-hero overflow-hidden p-2 shadow-elevated">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/second.jpg"
                    alt="Ambeshwari Ma'am teaching philosophy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 26rem"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </m.div>
          </div>

          <div className="order-1 flex flex-col items-start lg:order-2 lg:col-span-7">
            <m.div variants={staggerItem}>
              <div className="mb-6 flex size-14 items-center justify-center rounded-[1.25rem] bg-accent/5 text-accent shadow-sm border border-accent/10">
                <GraduationCap className="size-6" />
              </div>
              <p className="section-eyebrow">About the Educator</p>
              <h2 id="about-title" className="section-title text-h2">Meet Ambeshwari Ma&apos;am</h2>
            </m.div>

            <m.div variants={staggerItem} className="mt-8 border-l-2 border-accent/25 pl-4 sm:pl-6">
              <h3 className="text-xl sm:text-h3 font-semibold text-text-primary leading-snug">
                "More than a teacher. A mentor dedicated to helping every student understand, not memorize."
              </h3>
            </m.div>

            <m.div variants={staggerItem} className="mt-6 sm:mt-8 space-y-5">
              <p className="section-subtitle !mt-0 max-w-none text-sm sm:text-base">
                Every student learns differently. Over the years, I have worked with students from different boards, learning styles, and academic backgrounds. My teaching approach focuses on simplifying complex concepts, encouraging curiosity, and building confidence so that students don&apos;t just prepare for examinations—they truly understand the subject.
              </p>
            </m.div>

            <m.div
              variants={staggerItem}
              className="mt-8 sm:mt-12 w-full glass-card p-5 sm:p-8"
            >
              <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-text-muted mb-5">
                Our Educational Pillars
              </h4>

              <div className="flex flex-wrap gap-2 border-b border-divider pb-4">
                {coreValues.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex items-center gap-2 px-3 py-2 text-[0.8rem] sm:px-4 sm:py-2.5 sm:text-sm font-semibold rounded-[1rem] transition-all whitespace-nowrap ${
                        isActive ? "text-text-primary" : "text-text-muted hover:text-text-primary hover:bg-black/[0.02]"
                      }`}
                    >
                      <Icon className={`size-4 sm:size-4.5 transition-colors ${isActive ? "text-accent" : ""}`} />
                      <span>{tab.title}</span>
                      {isActive && (
                        <m.div
                          layoutId="activeTabIndicator"
                          className="absolute inset-0 bg-accent/5 border border-accent/10 rounded-[1rem] -z-10"
                          transition={transitions.spring}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 min-h-[100px]">
                <AnimatePresence mode="wait">
                  {coreValues.map((tab) => {
                    if (tab.id !== activeTab) return null;
                    return (
                      <m.div
                        key={tab.id}
                        variants={tabContent}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="space-y-2"
                      >
                        <h5 className="font-sans text-sm sm:text-base font-bold text-text-primary">
                          {tab.title} Approach
                        </h5>
                        <p className="font-secondary text-sm sm:text-[0.95rem] leading-relaxed text-text-secondary">
                          {tab.description}
                        </p>
                      </m.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </m.div>

          </div>

        </m.div>
      </div>
    </section>
  );
}

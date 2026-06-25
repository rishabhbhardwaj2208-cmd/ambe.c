"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { HelpCircle, Plus } from "lucide-react";
import { expandCollapse, revealViewport, sectionReveal, transitions } from "@/lib/motion";

const faqs = [
  {
    question: "Which boards do you teach?",
    answer: "I specialize in teaching Biology and Science for CBSE, ICSE, and various International Boards (IB, IGCSE, and A-Levels). My curriculum mapping, question banks, and mock papers are specifically structured to align with each board's latest examination guidelines.",
  },
  {
    question: "Are online classes available?",
    answer: "Yes, online classes are fully available and highly interactive. Over the years, I have successfully taught students across multiple countries, including India, Singapore, Australia, China, and the United Kingdom, maintaining a seamless learning experience across different timezones.",
  },
  {
    question: "How are classes conducted?",
    answer: "Classes are conducted live using high-definition video tools, interactive screen-sharing, conceptual illustrations, and digital whiteboards. The focus is on active learning, diagram workshops, and regular revision, rather than passive lecturing.",
  },
  {
    question: "Are individual sessions available?",
    answer: "Yes, I offer both closely-guided small group batches and highly personalized individual sessions, depending on the student's requirements. Individual mentoring is excellent for fast-tracked syllabus coverage, resolving specific conceptual blocks, or targeted board preparation.",
  },
  {
    question: "How can I schedule a demo class?",
    answer: "You can schedule a free, no-obligation 30-minute demo class by filling out the form on this page. Once submitted, I will review your preferences and contact you via email or phone within 24 hours to confirm the time slot and share the Google Meet invitation.",
  },
  {
    question: "What is the batch size?",
    answer: "To ensure that every student receives individual attention, my small group batches are strictly capped at 5 to 8 students. This ensures that I can personally review homework, monitor progress, and clarify doubts during every session.",
  },
];

function FAQItem({ item, isOpen, onClick }: { item: typeof faqs[0]; isOpen: boolean; onClick: () => void }) {
  return (
    <article className="border-b border-border last:border-0 overflow-hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onClick}
        className="flex w-full items-center justify-between py-8 text-left transition-colors duration-normal focus:outline-none group hover:text-accent"
      >
        <span className={`font-sans text-base font-bold transition-colors duration-normal sm:text-lg ${isOpen ? "text-accent" : "text-text-primary group-hover:text-accent"}`}>
          {item.question}
        </span>
        <span className={`ml-4 flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-normal ${isOpen ? "bg-accent text-white scale-110" : "bg-surface text-text-muted group-hover:bg-accent/10 group-hover:text-accent"}`}>
          <m.span
            initial={false}
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={transitions.fast}
            className="flex items-center justify-center"
          >
            <Plus className="size-4" />
          </m.span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            variants={expandCollapse}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="pb-6 pl-4 border-l-2 border-accent/60 font-secondary text-sm leading-relaxed text-text-muted sm:text-base">
              {item.answer}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faqs"
      className="section-space bg-canvas"
      aria-labelledby="faq-title"
    >
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

          <div className="flex flex-col items-start lg:col-span-4">
            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={sectionReveal}
            >
              <div className="mb-4 flex size-14 items-center justify-center rounded-[1.25rem] bg-accent/5 text-accent border border-accent/10 shadow-sm">
                <HelpCircle className="size-5" />
              </div>
              <p className="text-[0.75rem] font-bold uppercase tracking-[0.15em] text-accent">Support & FAQ</p>
              <h2
                id="faq-title"
                className="mt-4 text-h2 font-extrabold tracking-tight text-text-primary"
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-5 font-secondary text-body text-text-muted leading-relaxed">
                Here are answers to some of the questions parents and students commonly ask before joining. If you have any other questions, feel free to write to me directly.
              </p>
            </m.div>
          </div>

          <div className="rounded-[2rem] border border-border bg-canvas px-6 shadow-card sm:px-8 lg:col-span-8">
            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={sectionReveal}
              transition={{ delay: 0.1 }}
            >
              <div className="divide-y divide-border">
                {faqs.map((item, idx) => (
                  <FAQItem
                    key={idx}
                    item={item}
                    isOpen={openIndex === idx}
                    onClick={() => toggleIndex(idx)}
                  />
                ))}
              </div>
            </m.div>
          </div>

        </div>
      </div>
    </section>
  );
}

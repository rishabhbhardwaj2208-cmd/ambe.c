"use client";

import { useRef } from "react";
import { m } from "framer-motion";
import { MessageSquare, Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { revealViewport, sectionReveal } from "@/lib/motion";
import rawData from "../public/data/testimonials.json";

// Process the raw JSON data
const allTestimonials = rawData.map((t: any) => {
  let name = t["Full Name"] || "Student";
  const permission = t["May we feature your feedback on the website and promotional materials?  "];
  if (permission?.includes("first name only")) {
    name = name.split(" ")[0];
  } else if (permission?.includes("anonymously")) {
    name = "Anonymous Student";
  }

  const initials = name !== "Anonymous Student" 
    ? name.split(" ").map((n: string) => n[0]).join("").substring(0, 2).toUpperCase()
    : "AS";
  
  const text = t["In a few sentences, how would you describe Ambeshwari Ma'am as a teacher?  "] 
    || t["What is the one thing you appreciated most about her teaching?  "] || "";
    
  const infoParts: string[] = [];
  const classStr = t["Which class were you studying in when taught by Ambeshwari Ma'am?  "];
  if (classStr) infoParts.push(classStr.split(",").pop().trim());
  
  const boardStr = t["Which board were you studying under?  "];
  if (boardStr) infoParts.push(boardStr);
  
  const locationStr = t["City, State, Country"];
  if (locationStr) infoParts.push(locationStr.split(",")[0].trim()); 
  
  let score = t["What score/grade did you achieve after studying with Ambeshwari Ma'am? (Optional)  "];
  if (!score || String(score).length > 20) score = "Excellent Grades";

  return {
    name,
    info: infoParts.join(" · "),
    score: String(score),
    initials,
    text
  };
}).filter((t) => t.text && t.text.length > 10);

// Split testimonials into two rows for the dual-marquee effect
const midpoint = Math.ceil(allTestimonials.length / 2);
const row1 = allTestimonials.slice(0, midpoint);
const row2 = allTestimonials.slice(midpoint);

function TestimonialCard({ item }: { item: typeof allTestimonials[0] }) {
  return (
    <figure className="glass-card flex flex-col h-full w-[85vw] sm:w-[24rem] shrink-0 p-6 sm:p-7 hover:shadow-lg transition-shadow duration-300">
      <Quote className="size-7 text-blue-600/20 mb-3 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      
      <blockquote className="flex-1 font-secondary text-[0.9rem] leading-[1.65] text-gray-700 italic line-clamp-5">
        &ldquo;{item.text}&rdquo;
      </blockquote>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <figcaption className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 ring-2 ring-white">
            {item.initials}
          </div>
          <div>
            <span className="block font-sans text-sm font-bold text-gray-900">{item.name}</span>
            <span className="block text-[0.65rem] text-gray-500 mt-0.5">{item.info}</span>
          </div>
        </figcaption>

        <div className="text-right shrink-0 hidden sm:block">
          <div className="flex justify-end gap-0.5 text-amber-400" aria-label="5 star rating">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="size-3 fill-current" />
            ))}
          </div>
          <span className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[0.6rem] font-bold text-blue-600 truncate max-w-[90px]">
            {item.score}
          </span>
        </div>
      </div>
    </figure>
  );
}

function MarqueeRow({ items, reverse = false }: { items: typeof allTestimonials; reverse?: boolean }) {
  // Duplicate items enough times to fill the space and create seamless loop
  const duplicated = [...items, ...items, ...items, ...items];
  
  return (
    <div className="overflow-hidden w-full pause-marquee">
      <div 
        className={`flex gap-5 w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ animationDuration: `${items.length * 8}s` }}
      >
        {duplicated.map((item, idx) => (
          <TestimonialCard key={`${item.name}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-14 sm:py-20 bg-white overflow-hidden relative" aria-labelledby="testimonials-title">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-14">
          <m.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={sectionReveal}>
            <div className="flex justify-center mb-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 border border-blue-200">
                <MessageSquare className="size-4" />
                Student Stories
              </span>
            </div>
            <h2 id="testimonials-title" className="text-[2.2rem] sm:text-[3rem] font-extrabold tracking-tight text-[#0a1128] leading-tight mt-3">
              What Students Have to Say
            </h2>
            <p className="mt-4 text-[1rem] sm:text-[1.05rem] text-gray-600 leading-relaxed max-w-2xl mx-auto">
              The greatest measure of a teacher&apos;s impact is the success and confidence of the students they have guided.
            </p>
          </m.div>
        </div>
      </div>

      {/* Infinite scrolling marquee rows */}
      <div className="space-y-5">
        <MarqueeRow items={row1} />
        <MarqueeRow items={row2} reverse />
      </div>
    </section>
  );
}

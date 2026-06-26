"use client";

import { useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { m, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { GraduationCap, Award, Users, BookOpen, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem, heroReveal } from "@/lib/motion";
import { scrollToSection } from "@/lib/scroll";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const frameRef = useRef<number | null>(null);
  const pendingPoint = useRef({ x: 0, y: 0 });
  const enableTilt = !prefersReducedMotion;

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), { stiffness: 120, damping: 24, mass: 0.8 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2, 2]), { stiffness: 120, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (!enableTilt) return;
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const flush = () => {
      frameRef.current = null;
      mouseX.set(pendingPoint.current.x);
      mouseY.set(pendingPoint.current.y);
    };

    const handleMove = (event: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      pendingPoint.current = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(flush);
    };

    const handleLeave = () => {
      pendingPoint.current = { x: 0, y: 0 };
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(flush);
    };

    const node = containerRef.current;
    node?.addEventListener("mousemove", handleMove, { passive: true });
    node?.addEventListener("mouseleave", handleLeave);
    return () => {
      node?.removeEventListener("mousemove", handleMove);
      node?.removeEventListener("mouseleave", handleLeave);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [enableTilt, mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseLeave={enableTilt ? handleMouseLeave : undefined}
      className="relative overflow-hidden pb-6 pt-20 sm:pb-10 sm:pt-28 bg-[#f4f8fc]"
      aria-labelledby="hero-title"
    >
      <div className="container-site relative z-10">
        <m.div variants={staggerContainer} initial="hidden" animate="visible" className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            
            {/* Left Content */}
            <div className="order-2 space-y-8 lg:order-1 text-center sm:text-left">
              <m.div variants={staggerItem}>
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-100/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-600">
                  <GraduationCap className="size-4" />
                  15+ Years of Teaching Excellence
                </span>
              </m.div>

              <m.h1
                id="hero-title"
                variants={staggerItem}
                className="mt-6 font-sans text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold tracking-tight text-[#0a1128] leading-[1.1]"
              >
                Helping Students <br className="hidden sm:block" />
                Build Confidence in <br className="hidden sm:block" />
                <span className="text-blue-600">Biology & Science</span> <br className="hidden sm:block" />
                for Over 15 Years
              </m.h1>

              <m.p variants={staggerItem} className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-gray-600">
                Specialized coaching for Classes 9–12 with personalized guidance for CBSE, ICSE, and International Boards. Learn concepts deeply, prepare confidently, and achieve academic excellence.
              </m.p>

              <m.div variants={staggerItem} className="mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-4">
                <Button size="large" onClick={() => scrollToSection("demo-request")} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-14 px-8 font-semibold shadow-lg shadow-blue-600/20">
                  <span className="flex items-center gap-2">
                    <GraduationCap className="size-5" />
                    Schedule a Free Demo Class
                  </span>
                </Button>
                <Button variant="secondary" size="large" onClick={() => scrollToSection("courses")} className="rounded-xl h-14 px-8 font-semibold bg-white hover:bg-gray-50 border-gray-200">
                  <span className="flex items-center gap-2">
                    <BookOpen className="size-5" />
                    Explore Courses
                  </span>
                </Button>
              </m.div>

              {/* Bottom Stats Strip */}
              <m.div variants={staggerItem} className="mt-12 flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 w-fit mx-auto sm:mx-0">
                <div className="flex items-center gap-3 pr-6 sm:border-r border-gray-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 leading-tight">15+</p>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-gray-500">Years Experience</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 pr-6 sm:border-r border-gray-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Award className="size-5" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 leading-tight">100%</p>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-gray-500">Pass Rate</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Users className="size-5" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 leading-tight">5+</p>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-gray-500">Countries Reached</p>
                  </div>
                </div>
              </m.div>
            </div>

            {/* Right Image */}
            <div className="relative order-1 flex justify-center lg:justify-end lg:order-2">
              <m.div
                variants={heroReveal}
                style={enableTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
                className="relative w-full max-w-[32rem] lg:max-w-[38rem]"
              >
                {/* Background Shape */}
                <div className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 rounded-[2.5rem] bg-blue-50/80" />
                
                <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2.5rem] bg-transparent">
                  <Image
                    src="/transparent.png"
                    alt="Ambeshwari Ma'am"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 32rem"
                    className="object-cover object-bottom"
                  />
                </div>

                {/* Floating Badges */}
                <div className="absolute -left-6 top-1/4 animate-[float_6s_ease-in-out_infinite] hidden sm:block">
                  <div className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-sm p-3 pr-5 shadow-xl shadow-blue-900/5 border border-white">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <GraduationCap className="size-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm leading-tight">15+</p>
                      <p className="text-[0.65rem] font-semibold text-gray-500">Years of Experience</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-2 sm:-right-6 top-1/2 animate-[float-delayed_7s_ease-in-out_infinite_1s]">
                  <div className="flex items-center gap-2 sm:gap-3 rounded-2xl bg-white/95 backdrop-blur-sm p-2 sm:p-3 sm:pr-5 shadow-xl shadow-blue-900/5 border border-white scale-90 sm:scale-100">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <Award className="size-4 sm:size-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm leading-tight">100%</p>
                      <p className="text-[0.65rem] font-semibold text-gray-500">Pass Rate</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute left-2 sm:left-10 -bottom-4 sm:-bottom-6 animate-[float_8s_ease-in-out_infinite_2s]">
                  <div className="flex items-center gap-2 sm:gap-3 rounded-2xl bg-white/95 backdrop-blur-sm p-2 sm:p-3 sm:pr-5 shadow-xl shadow-blue-900/5 border border-white scale-90 sm:scale-100">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <Users className="size-4 sm:size-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm leading-tight">International</p>
                      <p className="text-[0.65rem] font-semibold text-gray-500">Students</p>
                    </div>
                  </div>
                </div>

              </m.div>
            </div>
            
          </div>
        </m.div>
      </div>
    </section>
  );
}

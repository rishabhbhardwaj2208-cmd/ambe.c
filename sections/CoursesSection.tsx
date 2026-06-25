"use client";

import { m } from "framer-motion";
import { Microscope, Atom, FlaskConical, Leaf, Star } from "lucide-react";
import { staggerContainer, staggerItem, revealViewport, sectionReveal } from "@/lib/motion";

const courses = [
  {
    id: "class-9-science",
    title: "Class 9 Science",
    classes: "Science Foundation",
    description: "Build a strong base in science subjects with conceptual learning and real-world examples.",
    icon: Leaf,
  },
  {
    id: "class-10-science",
    title: "Class 10 Science",
    classes: "Board Preparation",
    description: "Concept clarity with problem-solving techniques to confidently excel in board exams.",
    icon: Atom,
  },
  {
    id: "class-11-bio",
    title: "Class 11 Bio",
    classes: "Advanced Biology",
    description: "In-depth understanding of biology concepts with diagrams and foundational principles.",
    icon: Microscope,
  },
  {
    id: "class-12-bio",
    title: "Class 12 Bio",
    classes: "Board & Beyond",
    description: "Master complex biology mechanisms using logical breakdown for perfect board scores.",
    icon: FlaskConical,
  },
];

function CourseCard({ course }: { course: typeof courses[0] }) {
  const Icon = course.icon;
  return (
    <m.article
      variants={staggerItem}
      className="group relative flex w-full flex-col items-center text-center overflow-hidden rounded-[2rem] bg-white p-8 sm:p-10 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-2 border border-gray-100"
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
        <Icon className="size-8" />
      </div>

      <h3 className="font-sans text-xl font-bold text-gray-900">
        {course.title}
      </h3>
      
      <span className="mt-2 text-sm font-semibold text-blue-600">
        {course.classes}
      </span>

      <p className="mt-4 text-[0.95rem] leading-[1.6] text-gray-500">
        {course.description}
      </p>
    </m.article>
  );
}

export function CoursesSection() {
  return (
    <section
      id="courses"
      className="bg-[#f8fbff] py-14 sm:py-20 relative overflow-hidden"
      aria-labelledby="courses-title"
    >
      <div className="container-site relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={sectionReveal}
          >
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 border border-blue-200">
                <Star className="size-4" fill="currentColor" />
                Subjects & Courses
              </span>
            </div>
            
            <h2
              id="courses-title"
              className="mt-4 text-[2.5rem] sm:text-[3rem] font-extrabold tracking-tight text-[#0a1128] leading-tight"
            >
              Courses Tailored for Success
            </h2>
            <p className="mt-5 text-[1.05rem] text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Comprehensive coaching for Classes 9–12 designed to help you excel in academics and beyond.
            </p>
          </m.div>
        </div>

        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </m.div>
      </div>
    </section>
  );
}

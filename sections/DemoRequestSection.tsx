"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Calendar, CheckCircle2, Loader2, Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitDemoBooking } from "@/lib/firestore-submissions";
import { transitions } from "@/lib/motion";

export function DemoRequestSection() {
  const [formData, setFormData] = useState({
    name: "",
    parentName: "",
    email: "",
    phone: "",
    studentClass: "",
    board: "",
    preferredTime: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (formData.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (!formData.studentClass) newErrors.studentClass = "Please select your class.";
    if (!formData.board) newErrors.board = "Please select your academic board.";
    if (!formData.preferredTime) newErrors.preferredTime = "Please select a preferred slot.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          parentName: formData.parentName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          studentClass: formData.studentClass,
          board: formData.board,
          preferredTime: formData.preferredTime,
          message: formData.message.trim(),
        }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to submit request");

      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("Unable to submit your request. Please check your connection and try again.");
    }
  };

  return (
    <section
      id="demo-request"
      className="section-space bg-surface/30 relative overflow-hidden"
      aria-labelledby="demo-title"
    >
      <div className="container-site relative z-10">
        <div className="mx-auto max-w-3xl glass-card-hero p-6 shadow-elevated sm:p-10 md:p-12 transition-all duration-normal hover:shadow-hover">
          
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <m.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={transitions.default}
                className="flex flex-col items-center text-center py-8"
              >
                {/* Success check animation */}
                <m.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.15 }}
                  className="mb-6 flex size-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100"
                >
                  <CheckCircle2 className="size-12 animate-pulse" />
                </m.div>
                
                <h2 className="font-sans text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Demo Request Confirmed
                </h2>
                
                <p className="mt-4 max-w-md font-secondary text-sm sm:text-base leading-relaxed text-ink-muted">
                  Thank you! We&apos;ve received your slot preferences. Ambeshwari Ma&apos;am will review your details and connect with you via email/phone within 24 hours to share the class link.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setFormData({
                      name: "",
                      parentName: "",
                      email: "",
                      phone: "",
                      studentClass: "",
                      board: "",
                      preferredTime: "",
                      message: "",
                    });
                    setStatus("idle");
                  }}
                  className="mt-8 text-xs font-bold text-primary hover:text-primary-dark underline underline-offset-4 uppercase tracking-wider transition-colors"
                >
                  Submit another request
                </button>
              </m.div>
            ) : (
              <m.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Form Header */}
                <div className="text-center">
                  <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary-light/50 text-primary shadow-soft">
                    <Calendar className="size-5" />
                  </div>
                  <h2
                    id="demo-title"
                    className="text-h2 font-bold tracking-tight text-ink"
                  >
                    Schedule Your Free Demo Class
                  </h2>
                  <p className="mt-4 mx-auto max-w-xl font-secondary text-sm text-ink-muted leading-relaxed">
                    Experience the teaching methodology before making any commitment. Book a free demo session at a convenient time and discover how concept-based learning can make a difference.
                  </p>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                  
                  {/* Error Banner */}
                  {status === "error" && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs font-medium text-red-600">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label htmlFor="name" className="font-secondary text-xs font-bold text-ink mb-2">
                        Student Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Riya Sharma"
                        className={`input-field w-full ${errors.name ? "border-red-400" : ""}`}
                      />
                      {errors.name && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.name}</span>}
                    </div>

                    {/* Parent Name */}
                    <div className="flex flex-col">
                      <label htmlFor="parentName" className="font-secondary text-xs font-bold text-ink mb-2">
                        Parent Name <span className="text-ink-muted font-medium text-[10px]">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        id="parentName"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleChange}
                        placeholder="e.g. Rajesh Sharma"
                        className="input-field w-full"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Email */}
                    <div className="flex flex-col">
                      <label htmlFor="email" className="font-secondary text-xs font-bold text-ink mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
                        className={`input-field w-full ${errors.email ? "border-red-400" : ""}`}
                      />
                      {errors.email && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.email}</span>}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col">
                      <label htmlFor="phone" className="font-secondary text-xs font-bold text-ink mb-2">
                        Phone Number / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className={`input-field w-full ${errors.phone ? "border-red-400" : ""}`}
                      />
                      {errors.phone && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-3">
                    {/* Class */}
                    <div className="flex flex-col">
                      <label htmlFor="studentClass" className="font-secondary text-xs font-bold text-ink mb-2">
                        Class <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="studentClass"
                        name="studentClass"
                        value={formData.studentClass}
                        onChange={handleChange}
                        className={`input-field w-full ${errors.studentClass ? "border-red-400" : ""}`}
                      >
                        <option value="">Select class</option>
                        <option value="Class 9">Class 9</option>
                        <option value="Class 10">Class 10</option>
                        <option value="Class 11">Class 11</option>
                        <option value="Class 12">Class 12</option>
                      </select>
                      {errors.studentClass && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.studentClass}</span>}
                    </div>

                    {/* Board */}
                    <div className="flex flex-col">
                      <label htmlFor="board" className="font-secondary text-xs font-bold text-ink mb-2">
                        Board <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="board"
                        name="board"
                        value={formData.board}
                        onChange={handleChange}
                        className={`input-field w-full ${errors.board ? "border-red-400" : ""}`}
                      >
                        <option value="">Select board</option>
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="IB/IGCSE/International">International Boards</option>
                      </select>
                      {errors.board && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.board}</span>}
                    </div>

                    {/* Preferred Time */}
                    <div className="flex flex-col">
                      <label htmlFor="preferredTime" className="font-secondary text-xs font-bold text-ink mb-2">
                        Preferred Time Slot <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className={`input-field w-full ${errors.preferredTime ? "border-red-400" : ""}`}
                      >
                        <option value="">Select slot</option>
                        <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                        <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                        <option value="Evening (4 PM - 8 PM)">Evening (4 PM - 8 PM)</option>
                      </select>
                      {errors.preferredTime && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.preferredTime}</span>}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col">
                    <label htmlFor="message" className="font-secondary text-xs font-bold text-ink mb-2">
                      Message / Special Needs <span className="text-ink-muted font-medium text-[10px]">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about specific biology chapters, boards guidelines, or topics you want to prioritize..."
                      className="rounded-button border border-line bg-surface/40 px-4 py-3 text-xs text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      size="large"
                      className="w-full flex items-center justify-center gap-2 group relative overflow-hidden bg-primary text-white hover:bg-primary-dark transition-all duration-normal shadow-button hover:shadow-button-hover"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          <span>Scheduling your slot...</span>
                        </>
                      ) : (
                        <span className="flex items-center gap-2">
                          Request a Free Demo
                          <Send className="size-3.5 transition-transform duration-normal group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </span>
                      )}
                    </Button>
                  </div>

                </form>
              </m.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MessageCircle, Phone, Video, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitContactMessage } from "@/lib/firestore-submissions";
import { staggerContainer, staggerItem, transitions } from "@/lib/motion";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", phoneNumber: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      await submitContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        message: formData.message.trim(),
      });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("Unable to send your message. Please check your connection and try again.");
    }
  };

  return (
    <section
      id="contact"
      className="section-space section-gradient relative overflow-hidden"
      aria-labelledby="contact-title"
    >
      <div className="container-site relative z-10">
        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          
          {/* Left Column: Info Cards */}
          <div className="flex flex-col items-start lg:col-span-5">
            <m.div variants={staggerItem}>
              <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-accent/5 text-accent shadow-soft">
                <MessageCircle className="size-5" />
              </div>
              <p className="section-eyebrow">Get In Touch</p>
              <h2 id="contact-title" className="section-title text-h2">Let&apos;s Begin Your Learning Journey</h2>
              <p className="section-subtitle">
                Whether you have questions about class schedules, curriculum mapping, or billing, I&apos;d be happy to help. Feel free to get in touch, and together we&apos;ll find the best learning path for your child.
              </p>
            </m.div>

            {/* Channels */}
            <div className="mt-10 w-full space-y-4">
              <m.div variants={staggerItem}>
                <div className="glass-card flex items-center gap-5 p-5 transition-all duration-normal hover:shadow-elevated">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/5 text-accent">
                    <Mail className="size-4.5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-[10px] font-bold uppercase tracking-wider text-text-muted">Email Address</h4>
                    <p className="font-sans text-base font-bold text-text-primary mt-0.5">ambeshwari.com@gmail.com</p>
                  </div>
                </div>
              </m.div>

              <m.div variants={staggerItem}>
                <div className="glass-card flex items-center gap-5 p-5 transition-all duration-normal hover:shadow-elevated">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/5 text-accent">
                    <Phone className="size-4.5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-[10px] font-bold uppercase tracking-wider text-text-muted">WhatsApp / Call</h4>
                    <p className="font-sans text-base font-bold text-text-primary mt-0.5">+91 9650133369</p>
                  </div>
                </div>
              </m.div>

              <m.div variants={staggerItem}>
                <div className="glass-card flex items-center gap-5 p-5 transition-all duration-normal hover:shadow-elevated">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/5 text-accent">
                    <Video className="size-4.5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-[10px] font-bold uppercase tracking-wider text-text-muted">Class Portal</h4>
                    <p className="font-sans text-base font-bold text-text-primary mt-0.5">Conducted via Google Meet</p>
                  </div>
                </div>
              </m.div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <m.div variants={staggerItem} className="h-full">
              <div className="glass-card-hero h-full p-6 sm:p-10 md:p-12">
                
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <m.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={transitions.default}
                      className="flex h-full flex-col items-center justify-center text-center py-8"
                    >
                      <m.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.15 }}
                        className="mb-4 flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100"
                      >
                        <CheckCircle2 className="size-10" />
                      </m.div>
                      <h3 className="font-sans text-xl font-bold tracking-tight text-text-primary">Message Sent Successfully</h3>
                      <p className="mt-3 max-w-sm font-secondary text-sm leading-relaxed text-text-muted">
                        Thank you for reaching out! Your message has been sent. Ambeshwari Ma&apos;am will review it and get back to you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ name: "", email: "", phoneNumber: "", message: "" });
                          setStatus("idle");
                        }}
                        className="mt-6 text-xs font-bold text-accent hover:text-accent underline underline-offset-4 uppercase tracking-wider transition-colors"
                      >
                        Send another message
                      </button>
                    </m.div>
                  ) : (
                    <m.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <h3 className="font-sans text-xl font-bold tracking-tight text-text-primary">Contact Us</h3>
                      
                      {status === "error" && (
                        <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs font-medium text-red-600">
                          {errorMessage}
                        </div>
                      )}

                      {/* Name */}
                      <div className="flex flex-col">
                        <label htmlFor="contact-name" className="font-secondary text-xs font-bold text-text-primary mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Rajesh Sharma"
                          className={`input-field w-full ${errors.name ? "border-red-400" : ""}`}
                        />
                        {errors.name && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.name}</span>}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col">
                        <label htmlFor="phone" className="font-secondary text-xs font-bold text-text-primary mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          placeholder="e.g. +91 98765 43210"
                          className={`input-field w-full ${errors.phoneNumber ? "border-red-400" : ""}`}
                        />
                        {errors.phoneNumber && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.phoneNumber}</span>}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col">
                        <label htmlFor="contact-email" className="font-secondary text-xs font-bold text-text-primary mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rajesh@example.com"
                          className={`input-field w-full ${errors.email ? "border-red-400" : ""}`}
                        />
                        {errors.email && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.email}</span>}
                      </div>

                      {/* Message */}
                      <div className="flex flex-col">
                        <label htmlFor="contact-message" className="font-secondary text-xs font-bold text-text-primary mb-2">
                          Your Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Write your questions or queries here..."
                          className={`input-field w-full resize-y ${errors.message ? "border-red-400" : ""}`}
                        />
                        {errors.message && <span className="mt-1.5 text-[10px] font-semibold text-red-500">{errors.message}</span>}
                      </div>

                      {/* Submit Button */}
                      <div className="pt-2">
                        <Button type="submit" disabled={status === "loading"} size="large" className="w-full">
                          {status === "loading" ? (
                            <>
                              <Loader2 className="size-3.5 animate-spin" />
                              <span>Sending your message...</span>
                            </>
                          ) : (
                            <span className="flex items-center gap-2">
                              Send Message
                              <Send className="size-3.5 transition-transform duration-normal group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                            </span>
                          )}
                        </Button>
                      </div>

                    </m.form>
                  )}
                </AnimatePresence>
              </div>
            </m.div>
          </div>

        </m.div>
      </div>
    </section>
  );
}

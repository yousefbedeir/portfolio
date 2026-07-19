"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");

    // Simulate API submission
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset back to idle after 5s
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    }, 1800);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1.5 text-accent-purple font-mono text-sm tracking-wider uppercase"
          >
            <MessageSquare className="w-4 h-4" /> Connect
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Get In Touch
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-0.5 bg-gradient-to-r from-accent-purple to-accent-blue mt-2"
          />
        </div>

        {/* Contact Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Info cards (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl glass-card border border-white/5 bg-slate-900/10 flex items-center gap-4 hover:border-accent-blue/30 transition-all duration-300 group"
            >
              <div className="p-3 rounded-xl bg-accent-blue/10 text-accent-blue flex items-center justify-center flex-shrink-0 group-hover:bg-accent-blue/20 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-0.5 overflow-hidden">
                <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">
                  Email Me
                </span>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-white hover:text-accent-blue font-bold text-sm md:text-base truncate transition-colors"
                >
                  {portfolioData.personal.email}
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl glass-card border border-white/5 bg-slate-900/10 flex items-center gap-4 hover:border-accent-purple/30 transition-all duration-300 group"
            >
              <div className="p-3 rounded-xl bg-accent-purple/10 text-accent-purple flex items-center justify-center flex-shrink-0 group-hover:bg-accent-purple/20 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">
                  Call Me
                </span>
                <a
                  href={`tel:${portfolioData.personal.phone}`}
                  className="text-white hover:text-accent-purple font-bold text-sm md:text-base transition-colors"
                >
                  {portfolioData.personal.phone}
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl glass-card border border-white/5 bg-slate-900/10 flex items-center gap-4 hover:border-accent-cyan/30 transition-all duration-300 group"
            >
              <div className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan flex items-center justify-center flex-shrink-0 group-hover:bg-accent-cyan/20 transition-colors">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">
                  Location
                </span>
                <span className="text-white font-bold text-sm md:text-base">
                  {portfolioData.personal.location}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Form Card (Right) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 p-8 rounded-2xl glass-card border border-white/5 bg-slate-900/10 flex flex-col justify-between"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center gap-4 py-16 h-full"
                >
                  <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="p-4 bg-emerald-500/15 text-emerald-400 rounded-full border border-emerald-500/30"
                  >
                    <CheckCircle2 className="w-12 h-12" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                    <p className="text-slate-400 text-sm max-w-sm">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5 w-full h-full"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-slate-400">
                        Your Name <span className="text-accent-purple font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-accent-purple transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-slate-400">
                        Email Address <span className="text-accent-purple font-bold">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-accent-purple transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="text-xs font-mono text-slate-400">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-accent-purple transition-all"
                      placeholder="Opportunity / Collaboration"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-slate-400">
                      Message <span className="text-accent-purple font-bold">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-accent-purple transition-all resize-none"
                      placeholder="Hi Youssef, I would love to talk about..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full mt-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple text-white font-semibold flex items-center justify-center gap-2 hover:from-accent-blue/90 hover:to-accent-purple/90 transition-all cursor-pointer disabled:opacity-50 hover:shadow-lg hover:shadow-accent-purple/10"
                  >
                    {status === "submitting" ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

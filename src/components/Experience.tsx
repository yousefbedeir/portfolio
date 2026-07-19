"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Search } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1.5 text-accent-purple font-mono text-sm tracking-wider uppercase"
          >
            <Briefcase className="w-4 h-4" /> Career Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Professional Experience
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-0.5 bg-gradient-to-r from-accent-purple to-accent-blue mt-2"
          />
        </div>

        {/* Current Availability Badge/Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 p-4 rounded-2xl glass-card border border-accent-blue/30 bg-accent-blue/5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
        >
          <div className="p-3 rounded-xl bg-accent-blue/10 text-accent-blue flex items-center justify-center animate-pulse">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm md:text-base">
              Currently Open for Opportunities
            </h4>
            <p className="text-slate-400 text-xs md:text-sm mt-0.5">
              Actively seeking Backend .NET Developer roles. Ready to bring hands-on API and DB experience to your team.
            </p>
          </div>
        </motion.div>

        {/* Vertical Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l-2 border-slate-800/80 ml-4 md:ml-6 flex flex-col gap-12"
        >
          {portfolioData.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative pl-8 md:pl-10 group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-700 group-hover:border-accent-purple group-hover:bg-accent-purple transition-all duration-300 shadow-md group-hover:shadow-[0_0_10px_rgba(139,92,246,0.6)]" />

              {/* Experience Card */}
              <div className="p-6 rounded-2xl glass-card glass-card-hover border border-white/5 bg-slate-900/10">
                
                {/* Meta details (Header) */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4 pb-4 border-b border-slate-800/65">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-accent-purple transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-accent-blue font-semibold text-sm mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 text-slate-400 text-xs md:text-sm font-mono">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullet points */}
                <ul className="flex flex-col gap-2.5">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-slate-300 text-xs md:text-sm leading-relaxed flex items-start gap-2">
                      <span className="text-accent-purple font-bold mt-1 select-none">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

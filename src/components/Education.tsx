"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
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
    <section id="education" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1.5 text-accent-cyan font-mono text-sm tracking-wider uppercase"
          >
            <GraduationCap className="w-4 h-4" /> Academic & Accomplishments
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Education & Certifications
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-blue mt-2"
          />
        </div>

        {/* Education and Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Education - Left Col */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-accent-blue rounded-full inline-block" />
              Education History
            </h3>

            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-6 rounded-2xl glass-card border border-white/5 bg-slate-900/10 flex flex-col gap-4"
              >
                <div>
                  <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                  <p className="text-accent-blue font-semibold text-sm mt-0.5">{edu.institution}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>

                {edu.details && (
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed border-t border-slate-800/40 pt-4">
                    {edu.details}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Certifications - Right Col */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-accent-purple rounded-full inline-block" />
              Certifications & Honors
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolioData.certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl glass-card border border-white/5 bg-slate-900/5 hover:border-accent-purple/30 transition-all duration-300 flex items-start gap-3 h-full"
                >
                  <div className="p-2.5 rounded-xl bg-accent-purple/10 text-accent-purple flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="font-bold text-white text-xs md:text-sm leading-snug group-hover:text-accent-purple transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-slate-400 text-[11px] font-mono leading-tight">
                      {cert.issuer} {cert.year ? `(${cert.year})` : ""}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

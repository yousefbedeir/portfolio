"use client";

import { motion } from "framer-motion";
import { User, Goal, Globe2, Sparkles, Languages } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function About() {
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
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1.5 text-accent-blue font-mono text-sm tracking-wider uppercase"
          >
            <User className="w-4 h-4" /> About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Get to Know My Story
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-0.5 bg-gradient-to-r from-accent-blue to-accent-purple mt-2"
          />
        </div>

        {/* Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Summary & Objective */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Professional Summary */}
            <motion.div
              variants={itemVariants}
              className="p-8 rounded-2xl glass-card relative overflow-hidden group border border-white/5"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-blue/5 rounded-bl-full pointer-events-none group-hover:bg-accent-blue/10 transition-colors" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent-blue/10 text-accent-blue">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Professional Summary</h3>
              </div>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {portfolioData.personal.summary}
              </p>
            </motion.div>

            {/* Career Objective */}
            <motion.div
              variants={itemVariants}
              className="p-8 rounded-2xl glass-card relative overflow-hidden group border border-white/5"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-purple/5 rounded-bl-full pointer-events-none group-hover:bg-accent-purple/10 transition-colors" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent-purple/10 text-accent-purple">
                  <Goal className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Career Objective</h3>
              </div>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {portfolioData.personal.objective}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Soft Skills & Languages */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Soft Skills */}
            <motion.div
              variants={itemVariants}
              className="p-8 rounded-2xl glass-card border border-white/5"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-accent-cyan rounded-full inline-block" />
                Core Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.softSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              variants={itemVariants}
              className="p-8 rounded-2xl glass-card border border-white/5"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Languages className="w-5 h-5 text-accent-purple" />
                Languages
              </h3>
              <div className="flex flex-col gap-4">
                {portfolioData.languages.map((lang, index) => (
                  <div key={index} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-sm font-semibold">
                      <span className="text-slate-200">{lang.name}</span>
                      <span className="text-xs text-accent-cyan font-mono">{lang.level}</span>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{
                          width: lang.level.includes("Native") ? "100%" : "85%",
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

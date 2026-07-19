"use client";

import { motion } from "framer-motion";
import { Server, Database, Code2, Wrench, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const categoryConfig: Record<string, {
  icon: React.ReactNode;
  color: string;
  glow: string;
  border: string;
  bg: string;
  dot: string;
}> = {
  "Backend Development": {
    icon: <Server className="w-6 h-6" />,
    color: "text-accent-blue",
    glow: "hover:shadow-[0_0_30px_rgba(59,130,246,.25)]",
    border: "hover:border-accent-blue/40",
    bg: "bg-accent-blue/10",
    dot: "bg-accent-blue",
  },
  "Databases & Caching": {
    icon: <Database className="w-6 h-6" />,
    color: "text-accent-cyan",
    glow: "hover:shadow-[0_0_30px_rgba(34,211,238,.25)]",
    border: "hover:border-accent-cyan/40",
    bg: "bg-accent-cyan/10",
    dot: "bg-accent-cyan",
  },
  "Frontend Development": {
    icon: <Code2 className="w-6 h-6" />,
    color: "text-accent-purple",
    glow: "hover:shadow-[0_0_30px_rgba(168,85,247,.25)]",
    border: "hover:border-accent-purple/40",
    bg: "bg-accent-purple/10",
    dot: "bg-accent-purple",
  },
  "Dev Tools & Workflow": {
    icon: <Wrench className="w-6 h-6" />,
    color: "text-accent-magenta",
    glow: "hover:shadow-[0_0_30px_rgba(232,121,249,.25)]",
    border: "hover:border-accent-magenta/40",
    bg: "bg-accent-magenta/10",
    dot: "bg-accent-magenta",
  },
};

const defaultConfig = {
  icon: <Zap className="w-6 h-6" />,
  color: "text-accent-green",
  glow: "hover:shadow-[0_0_30px_rgba(52,211,153,.25)]",
  border: "hover:border-accent-green/40",
  bg: "bg-accent-green/10",
  dot: "bg-accent-green",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as const },
  },
};

const skillVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section heading */}
        <div className="flex flex-col items-center text-center gap-3 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/5 text-accent-cyan font-mono text-xs tracking-widest uppercase"
          >
            <Zap className="w-3.5 h-3.5" /> Technical Arsenal
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Skills &amp;{" "}
            <span className="shimmer-text">Expertise</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 text-sm max-w-md"
          >
            Tools and technologies I use to build powerful backend systems
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-20 h-[2px] bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple mt-1 rounded-full"
          />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {portfolioData.skills.map((category) => {
            const cfg = categoryConfig[category.title] ?? defaultConfig;

            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative p-6 rounded-2xl glass-card border border-white/5 cursor-default overflow-hidden transition-all duration-300 ${cfg.glow} ${cfg.border} group`}
              >
                {/* Background accent blob */}
                <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full ${cfg.bg} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Category header */}
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    className={`p-3 rounded-xl ${cfg.bg} ${cfg.color} border border-white/5`}
                  >
                    {cfg.icon}
                  </motion.div>
                  <h3 className="font-bold text-slate-100 text-sm leading-tight">{category.title}</h3>
                </div>

                {/* Skills as animated tags */}
                <motion.ul
                  variants={containerVariants}
                  className="flex flex-col gap-2 relative z-10"
                >
                  {category.skills.map((skill, idx) => (
                    <motion.li
                      key={skill.name}
                      variants={skillVariants}
                      custom={idx}
                      className="flex items-center gap-2.5 group/item"
                    >
                      <motion.span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`}
                        animate={{ scale: [1, 1.4, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                      />
                      <span className="text-sm text-slate-400 group-hover/item:text-slate-100 transition-colors duration-200 font-medium">
                        {skill.name}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Count badge */}
                <div className={`absolute bottom-4 right-4 text-[10px] font-mono ${cfg.color} opacity-50 group-hover:opacity-100 transition-opacity`}>
                  {category.skills.length} skills
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}


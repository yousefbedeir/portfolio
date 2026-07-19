"use client";

import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Library, ShieldCheck, ShoppingCart, Radio, BrainCircuit, Car, MessageSquareCode, ClipboardList, CalendarClock, Ticket } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { portfolioData, Project } from "@/data/portfolio";

export default function Projects() {
  // Map project to custom CSS gradient and icon
  const getProjectGraphic = (title: string) => {
    const cleanTitle = title.toLowerCase();
    if (cleanTitle.includes("surgenius")) {
      return {
        gradient: "from-blue-600/20 via-cyan-600/10 to-transparent",
        icon: <ShieldCheck className="w-12 h-12 text-accent-cyan" />,
        pattern: "bg-[radial-gradient(#0891b2_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "Graduation Project",
      };
    } else if (cleanTitle.includes("freshcart")) {
      return {
        gradient: "from-accent-purple/20 via-blue-600/10 to-transparent",
        icon: <ShoppingCart className="w-12 h-12 text-accent-blue" />,
        pattern: "bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "Web API",
      };
    } else if (cleanTitle.includes("echocast")) {
      return {
        gradient: "from-pink-600/20 via-accent-purple/10 to-transparent",
        icon: <Radio className="w-12 h-12 text-accent-purple" />,
        pattern: "bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "MVC App",
      };
    } else if (cleanTitle.includes("rentacar")) {
      return {
        gradient: "from-cyan-600/20 via-blue-600/10 to-transparent",
        icon: <Car className="w-12 h-12 text-cyan-400" />,
        pattern: "bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "Web API",
      };
    } else if (cleanTitle.includes("devconnect")) {
      return {
        gradient: "from-blue-600/20 via-emerald-600/10 to-transparent",
        icon: <MessageSquareCode className="w-12 h-12 text-emerald-400" />,
        pattern: "bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "WebSockets API",
      };
    } else if (cleanTitle.includes("taskflow")) {
      return {
        gradient: "from-amber-600/20 via-accent-purple/10 to-transparent",
        icon: <ClipboardList className="w-12 h-12 text-amber-400" />,
        pattern: "bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "Enterprise API",
      };
    } else if (cleanTitle.includes("medicare")) {
      return {
        gradient: "from-red-600/20 via-pink-600/10 to-transparent",
        icon: <CalendarClock className="w-12 h-12 text-rose-400" />,
        pattern: "bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "Web API",
      };
    } else if (cleanTitle.includes("eventhub")) {
      return {
        gradient: "from-accent-magenta/20 via-accent-purple/10 to-transparent",
        icon: <Ticket className="w-12 h-12 text-accent-magenta" />,
        pattern: "bg-[radial-gradient(#e879f9_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "Microservices",
      };
    } else {
      return {
        gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
        icon: <BrainCircuit className="w-12 h-12 text-emerald-400" />,
        pattern: "bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:16px_16px]",
        badge: "Machine Learning",
      };
    }
  };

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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/20">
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
            <FolderGit2 className="w-4 h-4" /> Showcase
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-0.5 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2"
          />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {portfolioData.projects.map((project, idx) => {
            const graphic = getProjectGraphic(project.title);

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group rounded-2xl glass-card border border-white/5 bg-slate-900/10 overflow-hidden flex flex-col h-full hover:border-accent-purple/35 transition-all duration-300"
              >
                {/* Project Graphic Header */}
                <div className={`h-48 relative overflow-hidden flex items-center justify-center bg-gradient-to-b ${graphic.gradient} border-b border-white/5`}>
                  <div className={`absolute inset-0 opacity-15 ${graphic.pattern}`} />
                  
                  {/* Outer circle layout */}
                  <div className="relative z-10 w-24 h-24 rounded-full bg-slate-950/80 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {graphic.icon}
                  </div>

                  {/* Badge */}
                  <span className="absolute top-4 right-4 px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider uppercase rounded-md bg-slate-950/80 border border-white/10 text-slate-300">
                    {graphic.badge}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-6 md:p-8 flex flex-col flex-1 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-xl font-bold text-white group-hover:text-accent-cyan transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Features Bullet List */}
                  <ul className="flex flex-col gap-2 my-2 border-t border-b border-slate-800/40 py-4 flex-1">
                    {project.details.map((detail, dIdx) => (
                      <li key={dIdx} className="text-[11px] md:text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                        <span className="text-accent-cyan font-bold">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((techItem, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded bg-slate-950/60 border border-slate-800 text-accent-blue"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-800/40">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-semibold text-xs md:text-sm transition-all cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4" />
                      Source Code
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple text-white font-semibold text-xs md:text-sm shadow-md hover:shadow-lg shadow-accent-purple/5 transition-all cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

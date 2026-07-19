"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, Mail, ArrowRight, ChevronDown, Code2, Database, Globe, Cpu } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";

/* ── Animated counter hook ── */
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return { count, ref };
}

/* ── Floating badge component ── */
function FloatingBadge({ icon, label, delay, top, right, left, bottom }: {
  icon: React.ReactNode; label: string; delay: number;
  top?: string; right?: string; left?: string; bottom?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 15 }}
      style={{ top, right, left, bottom }}
      className="absolute z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card border border-white/10 text-xs font-semibold text-slate-200 shadow-lg backdrop-blur-xl"
    >
      <motion.span
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: delay * 0.5, ease: "easeInOut" }}
        className="flex items-center"
      >
        {icon}
      </motion.span>
      {label}
    </motion.div>
  );
}

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    ".NET Backend Developer",
    "C# & ASP.NET Core Expert",
    "RESTful API Architect",
    "Clean Code Enthusiast",
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      timer = setTimeout(() => setTypedText(currentRole.substring(0, typedText.length - 1)), 45);
    } else {
      timer = setTimeout(() => setTypedText(currentRole.substring(0, typedText.length + 1)), 90);
    }
    if (!isDeleting && typedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  /* name split animation */
  const name = portfolioData.personal.name;
  const nameLetters = name.split("").map((ch, i) => ({ ch, i }));

  const { count: projCount, ref: projRef } = useCounter(4);
  const { count: techCount, ref: techRef } = useCounter(20);
  const { count: yearCount, ref: yearRef } = useCounter(1);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">

      {/* ── Subtle hero-specific spotlight ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,.06) 0%, transparent 65%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">

        {/* ════════════════ LEFT CONTENT ════════════════ */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start text-left gap-7 order-2 lg:order-1"
        >
          {/* Greeting pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-purple/30 bg-accent-purple/5 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-purple-300">
              Available for work
            </span>
          </motion.div>

          {/* Split-letter name */}
          <div className="flex flex-col gap-1">
            <p className="text-slate-500 text-base font-mono tracking-widest uppercase">Hello, I&apos;m</p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-none">
              <span className="flex flex-wrap">
                {nameLetters.map(({ ch, i }) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 50, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      delay: 0.35 + i * 0.045,
                      duration: 0.55,
                      ease: [0.215, 0.61, 0.355, 1],
                    }}
                    className={ch === " " ? "w-4" : "shimmer-text inline-block"}
                    style={{ display: "inline-block" }}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                ))}
              </span>
            </h1>
          </div>

          {/* Typing subtitle */}
          <div className="h-9 flex items-center">
            <span className="text-lg md:text-2xl font-mono text-slate-400">
              I&apos;m a{" "}
              <span className="text-white font-bold">{typedText}</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="font-bold text-accent-cyan ml-0.5"
              >|</motion.span>
            </span>
          </div>

          {/* Intro */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl"
          >
            {portfolioData.personal.summary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            {/* Primary shimmer button */}
            <button
              onClick={() => scrollToSection("projects")}
              className="relative flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white overflow-hidden group cursor-pointer"
              style={{ background: "linear-gradient(135deg,#3b82f6,#a855f7,#22d3ee)", backgroundSize: "200% 200%" }}
            >
              <span className="relative z-10 flex items-center gap-2">
                View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: "linear-gradient(135deg,#22d3ee,#a855f7,#3b82f6)", backgroundSize: "200%" }}
              />
              <div className="absolute inset-0 rounded-full shadow-lg shadow-accent-purple/30 group-hover:shadow-accent-purple/50 transition-shadow" />
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-700 hover:border-accent-cyan bg-slate-900/20 text-slate-300 hover:text-white transition-all duration-300 cursor-pointer text-sm group"
            >
              Contact Me <Mail className="w-4 h-4 group-hover:text-accent-cyan transition-colors" />
            </button>

            <a
              href="/cv.pdf"
              download
              className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-800/60 hover:border-slate-600 text-slate-500 hover:text-slate-200 transition-all duration-300 text-sm group"
            >
              Download CV <Download className="w-4 h-4 group-hover:animate-bounce" />
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="flex items-center gap-4 pt-5 border-t border-slate-800/60 w-full max-w-sm"
          >
            <span className="text-xs text-slate-600 font-mono tracking-widest uppercase">Find me on:</span>
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-accent-blue hover:neon-glow-blue hover:scale-110 transition-all duration-200">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-accent-purple hover:neon-glow-purple hover:scale-110 transition-all duration-200">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="flex flex-wrap gap-8 mt-2"
          >
            {[
              { ref: projRef, count: projCount, label: "Projects", suffix: "+" },
              { ref: techRef, count: techCount, label: "Technologies", suffix: "+" },
              { ref: yearRef, count: yearCount, label: "Year Experience", suffix: "+" },
            ].map(({ ref, count, label, suffix }) => (
              <div key={label} className="flex flex-col items-start gap-0.5">
                <span ref={ref} className="text-3xl font-bold shimmer-text">
                  {count}{suffix}
                </span>
                <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ════════════════ RIGHT — IMAGE ════════════════ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-2"
        >
          <div className="relative group w-64 h-64 md:w-80 md:h-80 lg:w-[360px] lg:h-[360px]">

            {/* Outer glow halo */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-cyan opacity-25 blur-3xl group-hover:opacity-45 transition-opacity duration-700 scale-110" />

            {/* Outer spinning ring */}
            <div className="absolute inset-0 rounded-full p-[2px] spin-slow"
              style={{ background: "conic-gradient(from 0deg, #3b82f6, #a855f7, #22d3ee, #e879f9, #3b82f6)" }}>
              <div className="w-full h-full rounded-full bg-[#02040a]" />
            </div>

            {/* Inner counter-spin ring */}
            <div className="absolute inset-[10px] rounded-full p-[1.5px] spin-reverse"
              style={{ background: "conic-gradient(from 180deg, #22d3ee, #3b82f6, transparent, transparent)" }}>
              <div className="w-full h-full rounded-full bg-[#02040a]" />
            </div>

            {/* Photo */}
            <div className="absolute inset-[18px] rounded-full overflow-hidden border border-white/10 z-10 shadow-2xl">
              <Image
                src="/profile.jpg"
                alt={portfolioData.personal.name}
                fill
                priority
                sizes="(max-width:768px) 256px, 360px"
                className="object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-700"
              />
              {/* Overlay gloss */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/20 pointer-events-none" />
            </div>

            {/* Floating badges */}
            <FloatingBadge icon={<Code2 className="w-3.5 h-3.5 text-accent-blue mr-1" />}  label="C# / .NET"    delay={0.8} top="-10%" left="50%" />
            <FloatingBadge icon={<Database className="w-3.5 h-3.5 text-accent-cyan mr-1" />} label="SQL Server"  delay={1.0} top="35%"  right="-18%" />
            <FloatingBadge icon={<Globe className="w-3.5 h-3.5 text-accent-purple mr-1" />}  label="REST API"    delay={1.2} bottom="5%" right="-12%" />
            <FloatingBadge icon={<Cpu className="w-3.5 h-3.5 text-accent-magenta mr-1" />}   label="ASP.NET Core" delay={1.4} bottom="12%" left="-18%" />

            {/* Dot accents */}
            <motion.div animate={{ scale:[1,1.3,1] }} transition={{ duration:2, repeat:Infinity }}
              className="absolute -top-4 -right-4 w-3 h-3 rounded-full bg-accent-cyan shadow-lg shadow-accent-cyan/60 z-20" />
            <motion.div animate={{ scale:[1,1.3,1] }} transition={{ duration:2.5, repeat:Infinity, delay:.8 }}
              className="absolute -bottom-4 -left-4 w-3 h-3 rounded-full bg-accent-purple shadow-lg shadow-accent-purple/60 z-20" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 cursor-pointer z-10"
        onClick={() => scrollToSection("about")}
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}

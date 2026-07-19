"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function InteractiveBackground() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      const x = e.clientX;
      const y = e.clientY;
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(168,85,247,.05), transparent 60%)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Mouse spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 transition-all duration-300" />

      {/* Orb 1 — top-left electric blue */}
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 60, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[15%] -left-[8%] w-[700px] h-[700px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,.18) 0%, transparent 70%)", filter: "blur(80px)" }}
      />

      {/* Orb 2 — bottom-right vivid purple */}
      <motion.div
        animate={{ x: [0, -70, 40, 0], y: [0, 50, -40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-[20%] -right-[8%] w-[800px] h-[800px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,.16) 0%, transparent 70%)", filter: "blur(100px)" }}
      />

      {/* Orb 3 — center-top cyan */}
      <motion.div
        animate={{ x: [0, 30, -50, 0], y: [0, 40, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[10%] left-[35%] w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,.1) 0%, transparent 70%)", filter: "blur(90px)" }}
      />

      {/* Orb 4 — right side magenta */}
      <motion.div
        animate={{ x: [0, -40, 20, 0], y: [0, -60, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute top-[40%] -right-[5%] w-[400px] h-[400px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(232,121,249,.1) 0%, transparent 70%)", filter: "blur(80px)" }}
      />

      {/* Orb 5 — bottom-left green accent */}
      <motion.div
        animate={{ x: [0, 50, -20, 0], y: [0, -30, 50, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        className="absolute bottom-[5%] left-[10%] w-[350px] h-[350px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(52,211,153,.08) 0%, transparent 70%)", filter: "blur(70px)" }}
      />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(148,163,184,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Top vignette fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#02040a] to-transparent" />
      {/* Bottom vignette fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#02040a] to-transparent" />
    </div>
  );
}


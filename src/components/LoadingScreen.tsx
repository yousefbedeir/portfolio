"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.6, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-darker"
        >
          {/* Animated Background Glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-[40%] -left-[40%] w-[80%] h-[80%] rounded-full bg-accent-blue/10 blur-[120px] animate-glow" />
            <div className="absolute -bottom-[40%] -right-[40%] w-[80%] h-[80%] rounded-full bg-accent-purple/10 blur-[120px] animate-glow [animation-delay:4s]" />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            {/* Spinning/Pulsing Logo */}
            <div className="relative flex items-center justify-center w-24 h-24">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                className="absolute inset-0 rounded-full border-t-2 border-r-2 border-transparent border-t-accent-blue border-r-accent-purple"
              />
              <motion.div
                animate={{ scale: [0.9, 1.1, 0.9] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple flex items-center justify-center shadow-lg shadow-accent-purple/20"
              >
                <span className="font-sans font-bold text-xl text-white tracking-wider">
                  YB
                </span>
              </motion.div>
            </div>

            {/* Subtext */}
            <div className="flex flex-col items-center gap-1">
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg font-semibold tracking-widest text-slate-200"
              >
                YOUSSEF BEDEIR
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.5 }}
                className="text-xs text-slate-400 tracking-wider font-mono"
              >
                Backend Developer
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

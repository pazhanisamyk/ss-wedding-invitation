
"use client";

import React from "react";
import { motion } from "framer-motion";

export function PageLoader() {
  return (
    
<motion.div
  className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-[#11100E]"
  initial={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.8, ease: "easeInOut" }}
>
  {/* Background wedding photograph */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('/images/moments/moment-1.jpeg')",
    }}
  />

  {/* Dark cinematic overlay */}
  <div className="absolute inset-0 bg-[#100F0D]/80" />

  {/* Soft gold glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(214,183,122,0.12),transparent_48%)]" />


      <div className="relative flex flex-col items-center">

        {/* Elegant SS monogram */}
        <motion.div
          className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full border border-[#D6B77A]/35"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-[7px] rounded-full border border-[#D6B77A]/15" />

          <motion.span
            className="font-serif text-[55px] tracking-[-0.12em] text-[#E8C77E]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            SS
          </motion.span>
        </motion.div>

        {/* Elegant divider */}
        <motion.div
          className="mt-9 flex items-center gap-3"
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "auto" }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <span className="h-px w-8 bg-[#B99A62]/60" />
          <span className="text-[9px] tracking-[0.45em] text-[#C7AA72] uppercase">
            Wedding Invitation
          </span>
          <span className="h-px w-8 bg-[#B99A62]/60" />
        </motion.div>

        {/* Main title */}
        <motion.p
          className="mt-5 font-serif text-[23px] tracking-wide text-[#F1E7D5]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          A Celebration of Love
        </motion.p>

        {/* Minimal loading line */}
        <div className="mt-10 h-px w-[130px] overflow-hidden bg-white/10">
          <motion.div
            className="h-full origin-left bg-[#D6B77A]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2, delay: 0.2, ease: "easeInOut" }}
          />
        </div>

        <motion.span
          className="mt-4 text-[8px] tracking-[0.35em] text-white/35 uppercase"
          animate={{ opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Loading
        </motion.span>
      </div>

      {/* Subtle bottom text */}
      <p className="absolute bottom-10 text-[8px] tracking-[0.4em] text-white/25 uppercase">
        Made with Love
      </p>
    </motion.div>
  );
}

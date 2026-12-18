
"use client";

import React from "react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";
import { ImagePlaceholder } from "./ImagePlaceholder";

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/**
 * Hero Wedding Invitation Section.
 * Displays a monochrome couple portrait behind a
 * transparent dark charcoal double-bordered invitation card.
 */
export function HeroSection() {
  return (
    <section
      aria-label="Wedding Invitation Details"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#161412] px-4 py-12 sm:px-6"
    >
      {/* Full-bleed couple portrait background */}
      <ImagePlaceholder
        label="Couple portrait background (monochrome)"
        src="/images/moments/moment-1.jpeg"
        variant="dark"
        showLabel
        priority
        objectFit="cover"
        className="!absolute inset-0 h-full w-full"
      />

      {/* Atmospheric dark vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50"
      />

      {/* Centered transparent double-bordered card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full translate-y-30 max-w-[400px] rounded-[26px] border border-white/20 bg-[#23201D]/35 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:max-w-[440px]"
      >
        {/* Inner inset border */}
        <div className="flex flex-col items-center rounded-[18px] border border-white/25 px-5 py-10 text-center sm:px-8 sm:py-12">

          {/* Invitation subtitle */}
          <motion.p
            custom={0.15}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="font-ui text-[10px] font-medium tracking-[0.26em] text-[#D8D2C8] uppercase sm:text-[11px]"
          >
            {INVITATION_CONFIG.heroSubtitle}
          </motion.p>

          {/* Couple names and parents */}
          <motion.div
            custom={0.25}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-5 flex flex-col items-center"
          >
            <h1 className="font-display text-[36px] leading-[1.18] font-bold italic text-white sm:text-[42px]">

              {/* Groom */}
              <span className="block">
                {INVITATION_CONFIG.coupleTitleLine1}
              </span>

              <p className="font-editorial mt-2 text-[12px] leading-relaxed font-normal not-italic text-[#DDD7CE] sm:text-[13px]">
                {INVITATION_CONFIG.bride.parents}
              </p>

              {/* Connector */}
              <span className="my-3 block text-[30px] font-semibold sm:text-[34px]">
                {INVITATION_CONFIG.coupleTitleConnector}
              </span>

              {/* Bride */}
              <span className="block">
                {INVITATION_CONFIG.coupleTitleLine2}
              </span>

              <p className="font-editorial mt-2 text-[12px] leading-relaxed font-normal not-italic text-[#DDD7CE] sm:text-[13px]">
                {INVITATION_CONFIG.groom.parents}
              </p>
            </h1>
          </motion.div>

          {/* Wedding quote */}
          <motion.p
            custom={0.38}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="font-editorial mt-7 max-w-[300px] text-[15px] leading-[1.6] italic text-[#E6E0D6] sm:text-[16px]"
          >
            {INVITATION_CONFIG.quote}
          </motion.p>

        </div>
      </motion.div>

      {/* Horizontal seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[3px] bg-black/70"
      />
    </section>
  );
}

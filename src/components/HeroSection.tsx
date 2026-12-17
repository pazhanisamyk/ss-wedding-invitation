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
 * Hero Wedding Invitation Section (00:06–00:08 in reference video).
 * Displays a full-bleed monochrome couple portrait placeholder behind a
 * frosted dark charcoal double-bordered invitation card.
 */
export function HeroSection() {
  return (
    <section
      aria-label="Wedding Invitation Details"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#161412] px-4 py-12 sm:px-6"
    >
      {/* IMAGE PLACEHOLDER: Hero background couple portrait (full-bleed monochrome photo) */}
      <ImagePlaceholder
        label="Couple portrait background (monochrome)"
        src="/images/moments/moment-3.jpeg"
        variant="dark"
        showLabel
        priority
        objectFit="cover"
        className="!absolute inset-0 h-full w-full"
      />

      {/* Subtle atmospheric dark vignette over background photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/60"
      />

      {/* Centered Double-Bordered Dark Charcoal Card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[400px] rounded-[26px] border border-white/15 bg-[#23201D]/88 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md sm:max-w-[440px]"
      >
        {/* Inner inset thin border matching the double-frame look */}
        <div className="flex flex-col items-center rounded-[18px] border border-white/25 px-5 py-10 text-center sm:px-8 sm:py-12">
          <motion.p
            custom={0.15}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="font-ui text-[10px] font-medium tracking-[0.26em] text-[#D8D2C8] uppercase sm:text-[11px]"
          >
            {INVITATION_CONFIG.heroSubtitle}
          </motion.p>

          <motion.div
            custom={0.25}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-5 flex flex-col items-center"
          >
            <h1 className="font-display text-[36px] leading-[1.18] font-bold italic text-white sm:text-[42px]">
              <span className="block">
                {INVITATION_CONFIG.coupleTitleLine1}
              </span>
              <span className="my-1 block text-[30px] font-semibold sm:text-[34px]">
                {INVITATION_CONFIG.coupleTitleConnector}
              </span>
              <span className="block">
                {INVITATION_CONFIG.coupleTitleLine2}
              </span>
            </h1>
          </motion.div>

          <motion.p
            custom={0.38}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="font-editorial mt-6 max-w-[300px] text-[15px] leading-[1.6] italic text-[#E6E0D6] sm:text-[16px]"
          >
            {INVITATION_CONFIG.quote}
          </motion.p>

          {/* Groom & Parents */}
          <motion.div
            custom={0.5}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-8"
          >
            <h2 className="font-display text-[25px] font-semibold tracking-tight text-white sm:text-[28px]">
              {INVITATION_CONFIG.groom.name}
            </h2>
            <p className="font-editorial mt-1 text-[13px] italic text-[#DDD7CE] sm:text-[14px]">
              {INVITATION_CONFIG.groom.parents}
            </p>
          </motion.div>

          {/* Bride & Parents */}
          <motion.div
            custom={0.62}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-6"
          >
            <h2 className="font-display text-[25px] font-semibold tracking-tight text-white sm:text-[28px]">
              {INVITATION_CONFIG.bride.name}
            </h2>
            <p className="font-editorial mt-1 text-[13px] italic text-[#DDD7CE] sm:text-[14px]">
              {INVITATION_CONFIG.bride.parents}
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Crisp horizontal seam separating hero portrait and save-the-date portrait (visible at 00:08) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[3px] bg-black/70"
      />
    </section>
  );
}


"use client";

import React from "react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function FooterSection() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#171513] px-6 py-16 text-center text-white sm:pt-20 sm:pb-16">

      {/* Background Image */}
      <ImagePlaceholder
        label="Couple hands & wedding ring background (monochrome)"
        src="/images/moments/moment-6.jpeg"
        variant="dark"
        showLabel
        objectFit="cover"
        className="!absolute inset-0 h-full w-full"
      />

      {/* Dark Cinematic Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171513]/85 via-[#171513]/75 to-[#11100F]/90"
      />

      {/* Subtle Champagne Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[220px] w-[280px] -translate-x-1/2 rounded-full bg-[#D6B77A]/[0.07] blur-[100px]"
      />

      {/* Footer Content */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mx-auto flex max-w-[380px] flex-col items-center"
      >
        {/* Closing Heading */}
        <h2 className="font-display text-[36px] leading-[1.15] font-bold italic text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-[42px]">
          {INVITATION_CONFIG.footer.heading}
        </h2>

        {/* Closing Message */}
        <p className="font-editorial mt-3 text-[14.5px] leading-[1.55] italic text-[#D6D0C6] sm:text-[15.5px]">
          <span className="block">
            {INVITATION_CONFIG.footer.subtitleLine1}
          </span>
          <span className="block">
            {INVITATION_CONFIG.footer.subtitleLine2}
          </span>
        </p>

        {/* Decorative Divider */}
        <div
          aria-hidden="true"
          className="mt-8 flex items-center gap-3"
        >
          <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#D6B77A]/70" />
          <span className="text-[10px] text-[#D6B77A]">♥</span>
          <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#D6B77A]/70" />
        </div>

        {/* Developer Credit */}
        <p className="font-editorial mt-8 text-[12px] tracking-[0.04em] text-[#B8B0A4]">
          {INVITATION_CONFIG.footer.credit}{" "}
          <a
            href="https://devpazhani.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D6B77A] underline decoration-[#D6B77A]/60 underline-offset-4 transition-colors duration-300 hover:text-[#E8C77E]"
          >
            Pazhanisany K
          </a>
          <span className="ml-1 text-[11px] text-[#D6B77A]">♥</span>
        </p>

        {/* Developer Designation */}
        <p className="font-editorial mt-2 text-[11px] tracking-[0.04em] text-[#A69E92] sm:text-[12px]">
          Full Stack Web & Mobile Application Developer
        </p>

      </motion.div>
    </footer>
  );
}

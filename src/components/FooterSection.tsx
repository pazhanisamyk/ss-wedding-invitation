"use client";

import React from "react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";

/**
 * Dark footer closing section matching the reference video (00:22).
 */
export function FooterSection() {
  return (
    <footer className="w-full bg-[#24211E] px-6 pt-16 pb-14 text-center text-white sm:pt-20 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65 }}
        className="mx-auto flex max-w-[380px] flex-col items-center"
      >
        <h2 className="font-display text-[36px] leading-[1.15] font-bold italic text-white sm:text-[42px]">
          {INVITATION_CONFIG.footer.heading}
        </h2>

        <p className="font-editorial mt-3 text-[14.5px] leading-[1.55] italic text-[#C9C3BA] sm:text-[15.5px]">
          <span className="block">
            {INVITATION_CONFIG.footer.subtitleLine1}
          </span>
          <span className="block">
            {INVITATION_CONFIG.footer.subtitleLine2}
          </span>
        </p>

        <p className="font-editorial mt-10 text-[12px] tracking-[0.04em] text-[#8A847C]">
          {INVITATION_CONFIG.footer.credit}
          <a href="https://devpazhani.netlify.app/" target="_blank" rel="noopener noreferrer">
            Pazhanisany K
          </a>
        </p>
        <p className="font-editorial mt-1 mb-4 text-[12px] tracking-[0.04em] text-[#8A847C]">
          Full Stack Web & Mobile Application Developer
        </p>

      </motion.div>
    </footer>
  );
}

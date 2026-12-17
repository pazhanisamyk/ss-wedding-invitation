"use client";

import React from "react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";
import { ImagePlaceholder } from "./ImagePlaceholder";

/**
 * "Our Moments" light cream gallery section with vertical stack of
 * rounded photo cards matching the reference video (00:19–00:23).
 */
export function MomentsGallery() {
  return (
    <section
      aria-label="Our Moments Photo Gallery"
      className="w-full bg-[#F4F1EA] px-4 pt-14 pb-16 sm:px-6 sm:pt-18 sm:pb-20"
    >
      <div className="mx-auto flex w-full max-w-[440px] flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="font-display text-center text-[38px] leading-[1.15] font-bold italic text-[#1A1816] sm:text-[44px]"
        >
          {INVITATION_CONFIG.momentsSection.heading}
        </motion.h2>


        <div className="mt-8 flex w-full flex-col gap-5 sm:mt-10 sm:gap-6">
          {INVITATION_CONFIG.momentsSection.moments.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group w-full overflow-hidden rounded-[22px] border border-[#CBB88E]/40 bg-[#E7E1D6] shadow-[0_12px_32px_rgba(26,24,22,0.1)]"
            >
              <div className={`relative w-full overflow-hidden ${moment.aspectClass}`}>
                <ImagePlaceholder
                  label={moment.placeholderComment}
                  src={moment.image}
                  variant="light"
                  objectFit="cover"
                  className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

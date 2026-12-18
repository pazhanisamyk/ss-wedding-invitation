
"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { EnvelopeIntro } from "./EnvelopeIntro";
import { AudioToggle } from "./AudioToggle";
import { HeroSection } from "./HeroSection";
import { SaveTheDateAndCountdown } from "./SaveTheDateAndCountdown";
import { EventsSection } from "./EventsSection";
import { MomentsGallery } from "./MomentsGallery";
import { FooterSection } from "./FooterSection";
import { PageLoader } from "./PageLoader";

/* ==========================================
   PAGE-WIDE CELEBRATION ATMOSPHERE
========================================== */

function CelebrationAtmosphere() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  const petals = [
    { left: "5%", size: 10, duration: 13, delay: 0, drift: 55 },
    { left: "14%", size: 13, duration: 16, delay: 4, drift: -45 },
    { left: "24%", size: 9, duration: 12, delay: 2, drift: 40 },
    { left: "35%", size: 12, duration: 15, delay: 7, drift: -60 },
    { left: "46%", size: 10, duration: 14, delay: 1, drift: 50 },
    { left: "57%", size: 14, duration: 17, delay: 5, drift: -45 },
    { left: "68%", size: 9, duration: 13, delay: 3, drift: 55 },
    { left: "79%", size: 12, duration: 16, delay: 8, drift: -50 },
    { left: "90%", size: 10, duration: 14, delay: 6, drift: 45 },
    { left: "97%", size: 13, duration: 18, delay: 2, drift: -35 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[40] overflow-hidden"
    >

      {/* SOFT GOLDEN DUST */}
      {Array.from({ length: 22 }).map((_, index) => (
        <motion.span
          key={`page-dust-${index}`}
          initial={{
            y: "-5vh",
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            y: "110vh",
            x: [0, index % 2 === 0 ? 18 : -18, 0],
            opacity: [0, 0.75, 0.55, 0],
            scale: [0.5, 1.2, 0.8],
          }}
          transition={{
            duration: 9 + (index % 6) * 2,
            delay: index * 0.45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 h-[3px] w-[3px] rounded-full bg-[#E8C77E]"
          style={{
            left: `${(index * 43 + 7) % 100}%`,
            boxShadow:
              "0 0 6px 2px rgba(232,199,126,0.45)",
          }}
        />
      ))}

      {/* OCCASIONAL GOLD SPARKLES */}
      {Array.from({ length: 6 }).map((_, index) => (
        <motion.span
          key={`page-sparkle-${index}`}
          initial={{
            y: "-5vh",
            opacity: 0,
            scale: 0,
            rotate: 0,
          }}
          animate={{
            y: "105vh",
            opacity: [0, 0.85, 0, 0.65, 0],
            scale: [0, 1, 0.5, 1.2, 0],
            rotate: [0, 45, 90, 135],
          }}
          transition={{
            duration: 12 + index * 2,
            delay: index * 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 h-[7px] w-[7px]"
          style={{
            left: `${12 + index * 15}%`,
            clipPath:
              "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
            background:
              "radial-gradient(circle, #FFF9DC, #E8C77E)",
            filter:
              "drop-shadow(0 0 5px rgba(232,199,126,0.65))",
          }}
        />
      ))}
    </div>
  );
}

/* ==========================================
   MAIN INVITATION PAGE
========================================== */

export function InvitationPage() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2400);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#111111]">
       <AnimatePresence>
        {isLoading && <PageLoader />}
      </AnimatePresence>

      {!isOpened && (
        <EnvelopeIntro
          onOpenComplete={() => setIsOpened(true)}
        />
      )}

      {isOpened && (
        <>
          {/* Continuous falling petals and gold particles */}
          <CelebrationAtmosphere />

          <div className="flex w-full flex-col">
            <HeroSection />
            <SaveTheDateAndCountdown />
            <EventsSection />
            <MomentsGallery />
            <FooterSection />
            <AudioToggle autoStart />
          </div>
        </>
      )}
    </main>
  );
}


"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface EnvelopeIntroProps {
  onOpenComplete: () => void;
}

const openingPetals = [
  { drift: -145, rise: -100, delay: 0.05, duration: 2.5, rotate: 260, size: 13 },
  { drift: -105, rise: -155, delay: 0.15, duration: 2.4, rotate: 190, size: 11 },
  { drift: -65, rise: -115, delay: 0.3, duration: 2.6, rotate: 320, size: 14 },
  { drift: -25, rise: -175, delay: 0.1, duration: 2.5, rotate: 230, size: 10 },
  { drift: 35, rise: -145, delay: 0.25, duration: 2.6, rotate: 300, size: 13 },
  { drift: 75, rise: -110, delay: 0.4, duration: 2.5, rotate: 180, size: 11 },
  { drift: 115, rise: -160, delay: 0.2, duration: 2.4, rotate: 280, size: 14 },
  { drift: 150, rise: -90, delay: 0.35, duration: 2.6, rotate: 220, size: 12 },
  { drift: -120, rise: -40, delay: 0.45, duration: 2.3, rotate: 340, size: 10 },
  { drift: 125, rise: -45, delay: 0.5, duration: 2.4, rotate: 250, size: 12 },
];

export function EnvelopeIntro({ onOpenComplete }: EnvelopeIntroProps) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;

    setIsOpening(true);

    timerRef.current = setTimeout(
  onOpenComplete,
  prefersReducedMotion ? 500 : 2000
);
  };

  return (
    <AnimatePresence>
      <motion.section
        key="envelope-intro"
        aria-label="Wedding invitation envelope"
        initial={{ opacity: 0 }}
        animate={{
          opacity: isOpening ? 0 : 1,
          scale: isOpening ? 1.03 : 1,
        }}
        transition={{
          duration: prefersReducedMotion ? 0.2 : 0.8,
          delay: isOpening && !prefersReducedMotion ? 1.7 : 0,
          ease: "easeInOut",
        }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F5EFE5]"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-[#24211E]/90" />

        <ImagePlaceholder
          label="Couple hands & wedding ring background (monochrome)"
          src="/images/moments/moment-1.jpeg"
          variant="dark"
          showLabel
          priority
          objectFit="cover"
          className="!absolute inset-0 h-full w-full"
        />

        {/* Dark overlay – controls background visibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#100F0D]/80"
        />

        {/* Paper grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Ambient glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6B77A]/15 blur-[100px]" />

        {/* Decorative corners */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            "-left-4 -top-4",
            "-right-4 -top-4 -scale-x-100",
            "-left-4 -bottom-4 -scale-y-100",
            "-right-4 -bottom-4 -scale-100",
          ].map((position, index) => (
            <motion.img
              key={position}
              src="/images/Corners1.png"
              alt=""
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 0.72, scale: 1 }}
              transition={{
                duration: 1.4,
                delay: prefersReducedMotion ? 0 : index * 0.12,
              }}
              className={`absolute h-auto w-38 object-contain sm:w-48 md:w-60 ${position}`}
            />
          ))}
        </div>

        {/* Golden particles */}
        {!prefersReducedMotion && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              ["14%", "28%"],
              ["84%", "32%"],
              ["20%", "76%"],
              ["80%", "73%"],
              ["50%", "17%"],
              ["92%", "55%"],
            ].map(([left, top], index) => (
              <motion.span
                key={index}
                className="absolute h-[3px] w-[3px] rounded-full bg-[#C5A15D] shadow-[0_0_10px_#D9B978]"
                style={{ left, top }}
                animate={{
                  opacity: [0.15, 0.8, 0.15],
                  y: [0, -12, 0],
                  scale: [0.8, 1.5, 0.8],
                }}
                transition={{
                  duration: 3 + index * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3,
                }}
              />
            ))}
          </div>
        )}


{/* ==========================================
    LUXURY PETAL & GOLD PARTICLE CELEBRATION
========================================== */}

{isOpening && !prefersReducedMotion && (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-[45] overflow-hidden"
  >
    {/* CHAMPAGNE ROSE PETALS */}
    {openingPetals.map((petal, index) => (
      <motion.div
        key={`luxury-petal-${index}`}
        initial={{
          left: "50%",
          top: "53%",
          x: "-50%",
          y: "-50%",
          opacity: 0,
          scale: 0.15,
          rotate: 0,
        }}
        animate={{
          left: `calc(50% + ${petal.drift}px)`,
          top: `calc(53% + ${petal.rise}px)`,
          opacity: [0, 1, 1, 0],
          scale: [0.15, 1, 1.1, 0.65],
          rotate: [0, petal.rotate * 0.45, petal.rotate],
        }}
        transition={{
          duration: petal.duration,
          delay: petal.delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute"
        style={{
          width: petal.size,
          height: petal.size * 1.65,
          transformOrigin: "center",
        }}
      >
        {/* Main curved petal */}
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            clipPath:
              "polygon(50% 0%, 78% 10%, 100% 38%, 88% 70%, 50% 100%, 12% 70%, 0% 38%, 22% 10%)",
            borderRadius: "50%",
            background:
              index % 3 === 0
                ? "linear-gradient(145deg, #FFF9EB 0%, #F1DDB9 45%, #C6A36B 100%)"
                : index % 3 === 1
                  ? "linear-gradient(145deg, #F9EBD8 0%, #E8C77E 55%, #B89458 100%)"
                  : "linear-gradient(145deg, #FFFDF5 0%, #EAD6B5 55%, #D1AE76 100%)",
            boxShadow: "inset 0 0 5px rgba(255,255,255,0.65)",
          }}
        >
          {/* Delicate central highlight */}
          <span
            className="absolute left-1/2 top-[12%] h-[65%] w-[1px] -translate-x-1/2 rotate-[8deg] rounded-full"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.8), rgba(255,255,255,0.05))",
            }}
          />

          {/* Soft petal glow */}
          <span className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-[#8F682E]/20" />
        </div>
      </motion.div>
    ))}

    {/* GOLDEN DUST PARTICLES */}
    {Array.from({ length: 28 }).map((_, index) => {
      const angle = (index * 137.5 * Math.PI) / 180;
      const distance = 65 + (index % 7) * 27;
      const duration = 1.7 + (index % 5) * 0.18;

      return (
        <motion.span
          key={`gold-dust-${index}`}
          initial={{
            left: "50%",
            top: "53%",
            opacity: 0,
            scale: 0,
          }}
          animate={{
            left: `calc(50% + ${Math.cos(angle) * distance}px)`,
            top: `calc(53% + ${Math.sin(angle) * distance - 35}px)`,
            opacity: [0, 1, 0.75, 0],
            scale: [0, 1.5, 1, 0.2],
          }}
          transition={{
            duration,
            delay: 0.15 + (index % 8) * 0.07,
            ease: "easeOut",
          }}
          className="absolute h-[3px] w-[3px] rounded-full bg-[#F9D98F]"
          style={{
            boxShadow:
              "0 0 5px 2px rgba(232,199,126,0.65), 0 0 12px rgba(232,199,126,0.35)",
          }}
        />
      );
    })}

    {/* FOUR-POINT GOLD SPARKLES */}
    {Array.from({ length: 9 }).map((_, index) => {
      const angle = (index * 40 * Math.PI) / 180;
      const distance = 75 + (index % 3) * 35;

      return (
        <motion.span
          key={`gold-star-${index}`}
          initial={{
            left: "50%",
            top: "53%",
            opacity: 0,
            scale: 0,
            rotate: 0,
          }}
          animate={{
            left: `calc(50% + ${Math.cos(angle) * distance}px)`,
            top: `calc(53% + ${Math.sin(angle) * distance}px)`,
            opacity: [0, 1, 0.8, 0],
            scale: [0, 1.3, 0.8, 0],
            rotate: [0, 45, 90],
          }}
          transition={{
            duration: 1.9,
            delay: 0.25 + index * 0.1,
            ease: "easeOut",
          }}
          className="absolute h-[11px] w-[11px]"
          style={{
            clipPath:
              "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
            background:
              "radial-gradient(circle, #FFF9DC 0%, #E8C77E 65%, #B89458 100%)",
            filter: "drop-shadow(0 0 5px rgba(232,199,126,0.8))",
          }}
        />
      );
    })}

    {/* CENTRAL GOLDEN GLOW */}
    <motion.div
      initial={{ opacity: 0, scale: 0.2 }}
      animate={{
        opacity: [0, 0.55, 0],
        scale: [0.2, 1.5, 2.2],
      }}
      transition={{
        duration: 1.4,
        ease: "easeOut",
      }}
      className="absolute left-1/2 top-[53%] h-[130px] w-[130px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8C77E]/25 blur-[45px]"
    />
  </div>
)}



        {/* Main content */}
        <div className="relative z-10 flex h-full w-full max-w-[620px] flex-col items-center justify-center px-5 py-8">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mb-7 flex flex-col items-center text-center"
          >
            <span className="font-ui text-[9px] uppercase tracking-[0.4em] text-[#FFFFFF] sm:text-[10px]">
              {INVITATION_CONFIG.heroSubtitle}
            </span>

            <div className="mt-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#FFFFFF]/60" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#FFFFFF]" />
              <span className="h-px w-10 bg-[#FFFFFF]/60" />
            </div>
          </motion.div>


          {/* ==========================================
    MODERN LUXURY ENVELOPE
========================================== */}

          <motion.div
            aria-label="Wedding invitation envelope"
            role="group"
            className="group relative mx-auto block w-full max-w-[360px] cursor-pointer border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A] focus-visible:ring-offset-8 focus-visible:ring-offset-transparent disabled:cursor-default sm:max-w-[410px]"
            whileHover={
              !isOpening && !prefersReducedMotion
                ? { y: -5 }
                : {}
            }
            whileTap={
              !isOpening && !prefersReducedMotion
                ? { scale: 0.985 }
                : {}
            }
          >
            <div
              className="relative h-[410px] w-full sm:h-[470px]"
              style={{ perspective: "1600px" }}
            >

              {/* Ambient envelope shadow */}
              <div className="absolute bottom-[8%] left-[5%] right-[5%] h-[55%] rounded-full bg-black/30 blur-3xl" />

              {/* Envelope body */}
              <div className="absolute bottom-[9%] left-0 right-0 h-[67%] overflow-hidden rounded-[5px] border border-[#DCC9A6] bg-gradient-to-br from-[#FFFDF9] via-[#F4EBDD] to-[#E6D9C5] shadow-[0_28px_65px_rgba(0,0,0,0.28)]">

                {/* Paper texture */}
                <div
                  className="absolute inset-0 opacity-[0.16]"
                  style={{
                    backgroundImage:
                      "radial-gradient(#A38A5C 0.5px, transparent 0.5px)",
                    backgroundSize: "5px 5px",
                  }}
                />

                {/* Inner envelope border */}
                <div className="absolute inset-[10px] border border-[#B99B66]/40" />
                <div className="absolute inset-[15px] border border-white/60" />

                {/* Left fold */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#E8D9C7] via-[#F2E9DC] to-[#E4D4C0]"
                  style={{
                    clipPath: "polygon(0 0, 50% 66%, 0 100%)",
                  }}
                />

                {/* Right fold */}
                <div
                  className="absolute inset-0 bg-gradient-to-bl from-[#D8D7C4] via-[#EEE8D9] to-[#DED3C1]"
                  style={{
                    clipPath: "polygon(100% 0, 50% 66%, 100% 100%)",
                  }}
                />

                {/* Bottom pocket */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-[#FFFDF8] via-[#F4EBDD] to-[#E6D7C3]"
                  style={{
                    clipPath:
                      "polygon(0 66%, 50% 100%, 100% 66%, 100% 100%, 0 100%)",
                  }}
                />

                {/* Fold highlights */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 L50 66 L100 0"
                    fill="none"
                    stroke="#B99B66"
                    strokeOpacity=".55"
                    strokeWidth=".4"
                  />
                  <path
                    d="M0 66 L50 100 L100 66"
                    fill="none"
                    stroke="#B99B66"
                    strokeOpacity=".65"
                    strokeWidth=".45"
                  />
                </svg>

                {/* Bottom signature ornament */}
                <div className="absolute bottom-[9%] left-1/2 flex -translate-x-1/2 items-center gap-3">
                  <span className="h-px w-8 bg-[#B99B66]/60" />
                  <span className="rotate-45 border border-[#B99B66] p-[3px]" />
                  <span className="h-px w-8 bg-[#B99B66]/60" />
                </div>
              </div>

              {/* =====================================
        INVITATION CARD
    ===================================== */}

              <motion.div
                initial={{ y: 145, opacity: 0, scale: 0.96 }}
                animate={
                  isOpening
                    ? {
                      y: -100,
                      opacity: 0,
                      scale: 0.92,
                    }
                    : {
                      y: 145,
                      opacity: 0,
                      scale: 0.96,
                    }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.85,
                  delay: isOpening && !prefersReducedMotion ? 0.45 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-[10%] top-[6%] z-10 flex h-[74%] w-[80%] items-center justify-center overflow-hidden rounded-[4px] border border-[#D5BF96] bg-gradient-to-br from-[#FFFEFA] via-[#FBF8F0] to-[#F1E7D6] shadow-[0_15px_45px_rgba(0,0,0,0.22)]"
              >

                {/* Card paper texture */}
                <div
                  className="absolute inset-0 opacity-[0.12]"
                  style={{
                    backgroundImage:
                      "radial-gradient(#B99B66 0.5px, transparent 0.5px)",
                    backgroundSize: "6px 6px",
                  }}
                />

                {/* Double border */}
                <div className="absolute inset-[11px] border border-[#B99B66]/65" />
                <div className="absolute inset-[16px] border border-[#D8C6A4]/60" />

                {/* Minimal corner detailing */}
                <span className="absolute left-[23px] top-[23px] h-5 w-5 border-l border-t border-[#B99B66]/70" />
                <span className="absolute right-[23px] top-[23px] h-5 w-5 border-r border-t border-[#B99B66]/70" />
                <span className="absolute bottom-[23px] left-[23px] h-5 w-5 border-b border-l border-[#B99B66]/70" />
                <span className="absolute bottom-[23px] right-[23px] h-5 w-5 border-b border-r border-[#B99B66]/70" />

                {/* Invitation typography */}
                <div className="relative z-10 flex w-full flex-col items-center px-5 text-center">

                  <span className="font-ui mb-5 text-[8px] uppercase tracking-[0.42em] text-[#9D8358]">
                    Together with love
                  </span>

                  {/* Monogram */}
                  <span className="font-script text-[72px] leading-none text-[#987A47] sm:text-[84px]">
                    {INVITATION_CONFIG.monogram}
                  </span>

                  {/* Gold separator */}
                  <div className="mt-5 flex items-center gap-3">
                    <span className="h-px w-7 bg-[#B99B66]/70" />
                    <span className="h-1.5 w-1.5 rotate-45 border border-[#B99B66]" />
                    <span className="h-px w-7 bg-[#B99B66]/70" />
                  </div>

                  {/* Couple names */}
                  <span className="font-editorial mt-5 w-full text-center text-[10px] uppercase tracking-[0.22em] text-[#776344] sm:text-[11px]">
                    {INVITATION_CONFIG.coupleTitleLine1}
                    {" & "}
                    {INVITATION_CONFIG.coupleTitleLine2}
                  </span>

                  <span className="mt-4 text-[7px] uppercase tracking-[0.38em] text-[#A48A5D]">
                    A celebration of love
                  </span>
                </div>
              </motion.div>

              {/* =====================================
        3D ENVELOPE FLAP
    ===================================== */}

              <motion.div
                initial={{ rotateX: 0 }}
                animate={{
                  rotateX: isOpening ? -175 : 0,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 1.05,
                  ease: [0.65, 0, 0.35, 1],
                }}
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
                className="absolute left-0 right-0 top-[24%] z-30 h-[39%]"
              >
                {/* Flap surface */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-[#FFFDF8] via-[#F6EDDF] to-[#E5D6C1] drop-shadow-[0_8px_12px_rgba(0,0,0,0.15)]"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  }}
                />

                {/* Flap gold detailing */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 L50 100 L100 0"
                    fill="none"
                    stroke="#B99B66"
                    strokeOpacity=".5"
                    strokeWidth=".45"
                  />
                </svg>
              </motion.div>

              {/* =====================================
        CHAMPAGNE GOLD WAX SEAL
    ===================================== */}

              <motion.div
                animate={
                  isOpening
                    ? {
                      scale: [1, 1.35, 0.8, 0],
                      opacity: [1, 1, 0.7, 0],
                      y: [0, -12, 15, 45],
                      rotate: [0, -15, 35, 90],
                    }
                    : prefersReducedMotion
                      ? {
                        scale: 1,
                        opacity: 1,
                        y: 0,
                        rotate: 0,
                      }
                      : {
                        scale: [1, 1.025, 1],
                        y: [0, -2, 0],
                      }
                }
                transition={
                  isOpening
                    ? {
                      duration: prefersReducedMotion ? 0.2 : 0.85,
                      ease: "easeInOut",
                    }
                    : {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                }
                className="wax-seal-metallic absolute left-1/2 top-[52%] z-40 flex h-[74px] w-[74px] -translate-x-1/2 items-center justify-center rounded-full border border-[#F0D9A4] shadow-[0_10px_28px_rgba(0,0,0,0.3)] sm:h-[86px] sm:w-[86px]"
              >

                {/* Outer engraving */}
                <div className="absolute inset-[5px] rounded-full border border-[#FFF0BF]/65" />

                {/* Inner embossed ring */}
                <div className="absolute inset-[11px] rounded-full border border-[#FFF0BF]/45 shadow-[inset_0_2px_6px_rgba(77,47,8,0.25)]" />

                {/* Initials */}
                <span className="relative z-10 font-script mt-1 text-[24px] text-[#634511]">
                  {INVITATION_CONFIG.monogram}
                </span>
              </motion.div>

              {/* OPEN BUTTON INSIDE ENVELOPE */}
              <motion.button
                type="button"
                onClick={handleOpen}
                disabled={isOpening}
                aria-label="Open wedding invitation"
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: isOpening ? 0 : 1,
                  y: isOpening ? 15 : 0,
                  scale: isOpening ? 0.9 : 1,
                }}
                transition={{ duration: 0.35 }}
                whileHover={!isOpening ? { scale: 1.06 } : {}}
                whileTap={!isOpening ? { scale: 0.94 } : {}}
                className="
    absolute bottom-[19%] left-1/2 z-50
    -translate-x-1/2
    rounded-full
    border border-[#E9D5AA]
    bg-gradient-to-r from-[#B89458] via-[#E4CC9B] to-[#B89458]
    px-9 py-2.5
    font-ui text-[10px]
    font-semibold tracking-[0.4em]
    text-[#342719]
    shadow-[0_4px_16px_rgba(100,65,20,0.3)]
    transition-shadow duration-300
    hover:shadow-[0_6px_24px_rgba(198,168,117,0.5)]
    disabled:cursor-default
  "
              >
                {INVITATION_CONFIG.envelopePrompt}
              </motion.button>

            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mb-7 flex flex-col items-center text-center"
          >            

            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#FFFFFF]/60" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#FFFFFF]" />
              <span className="h-px w-10 bg-[#FFFFFF]/60" />
            </div>

            <span className="mt-4 font-ui text-[9px] uppercase tracking-[0.4em] text-[#FFFFFF] sm:text-[10px]">
              {INVITATION_CONFIG.heroSubtitle2}
            </span>
          </motion.div>

        </div>
      </motion.section> 
    </AnimatePresence>
  );
}

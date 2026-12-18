"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const HEART_PARTICLES = [
  { id: 1, x: "14%", y: "74%", delay: 0.0, size: 12, driftX: -8 },
  { id: 2, x: "26%", y: "48%", delay: 0.08, size: 14, driftX: -12 },
  { id: 3, x: "38%", y: "78%", delay: 0.14, size: 11, driftX: 6 },
  { id: 4, x: "48%", y: "34%", delay: 0.04, size: 15, driftX: -4 },
  { id: 5, x: "62%", y: "66%", delay: 0.12, size: 13, driftX: 10 },
  { id: 6, x: "74%", y: "42%", delay: 0.06, size: 14, driftX: 8 },
  { id: 7, x: "84%", y: "72%", delay: 0.18, size: 12, driftX: 14 },
  { id: 8, x: "19%", y: "26%", delay: 0.2, size: 10, driftX: -10 },
  { id: 9, x: "55%", y: "22%", delay: 0.16, size: 11, driftX: 5 },
  { id: 10, x: "82%", y: "28%", delay: 0.1, size: 13, driftX: 12 },
  { id: 11, x: "32%", y: "58%", delay: 0.22, size: 12, driftX: -6 },
  { id: 12, x: "69%", y: "82%", delay: 0.15, size: 11, driftX: 7 },
];

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

/**
 * "Remember the Date" interactive gold scratch-to-reveal card +
 * "The Countdown Begins" 4-column timer over a full-bleed monochrome background
 * matching the reference video (00:08–00:15).
 */
export function SaveTheDateAndCountdown() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Live countdown tick (client-only to prevent hydration mismatch)
  useEffect(() => {
    setMounted(true);
    const update = () =>
      setTimeLeft(computeTimeLeft(INVITATION_CONFIG.countdown.targetIso));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Draw the metallic gold foil + diagonal stripes + "SCRATCH TO REVEAL" onto canvas
  const initScratchCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Base warm gold gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#F7C331");
    grad.addColorStop(0.5, "#F2B622");
    grad.addColorStop(1, "#E5A414");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal foil sheen bands matching frame 00:09
    ctx.save();
    ctx.strokeStyle = "rgba(255, 240, 175, 0.22)";
    ctx.lineWidth = 10;
    for (let i = -height; i < width + height; i += 24) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height, height);
      ctx.stroke();
    }
    ctx.restore();

    // Centered "SCRATCH TO REVEAL" label
    ctx.fillStyle = "rgba(92, 67, 9, 0.72)";
    ctx.font = "600 11px Montserrat, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const text = INVITATION_CONFIG.saveTheDate.scratchPrompt;
    // Draw with subtle letter-spacing feel
    const chars = text.split("");
    const spacing = 2.4;
    const totalWidth =
      chars.reduce((sum, ch) => sum + ctx.measureText(ch).width, 0) +
      spacing * (chars.length - 1);
    let cursorX = width / 2 - totalWidth / 2;
    for (const ch of chars) {
      const w = ctx.measureText(ch).width;
      ctx.fillText(ch, cursorX + w / 2, height / 2);
      cursorX += w + spacing;
    }
  }, []);

  useEffect(() => {
    if (isRevealed) return;
    initScratchCanvas();
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isRevealed && strokeCountRef.current === 0) {
          initScratchCanvas();
        }
      });
    }
    const handleResize = () => initScratchCanvas();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [initScratchCanvas, isRevealed]);

  const triggerReveal = useCallback(() => {
    setIsRevealed((prev) => {
      if (prev) return prev;
      setShowHearts(true);
      window.setTimeout(() => setShowHearts(false), 2600);
      return true;
    });
  }, []);

  const checkScratchProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (!width || !height) return;
    const imageData = ctx.getImageData(0, 0, width, height).data;

    let transparentPixels = 0;
    let sampled = 0;
    // Sample every 16th pixel for fast, smooth checking
    for (let i = 3; i < imageData.length; i += 64) {
      sampled++;
      if (imageData[i] < 128) transparentPixels++;
    }

    if (sampled > 0 && transparentPixels / sampled >= 0.36) {
      triggerReveal();
    }
  }, [isRevealed, triggerReveal]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 42;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 8 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const countdownItems = [
    {
      label: "DAYS",
      value: mounted ? String(timeLeft.days).padStart(3, "0") : "000",
    },
    {
      label: "HOURS",
      value: mounted ? String(timeLeft.hours).padStart(2, "0") : "00",
    },
    {
      label: "MINUTES",
      value: mounted ? String(timeLeft.minutes).padStart(2, "0") : "00",
    },
    {
      label: "SECONDS",
      value: mounted ? String(timeLeft.seconds).padStart(2, "0") : "00",
    },
  ];

  return (
    <section
      aria-label="Remember the Date and Countdown"
      className="relative flex w-full flex-col items-center overflow-hidden bg-[#141312] px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-24"
    >
      <ImagePlaceholder
        label="Couple hands & wedding ring background (monochrome)"
        src="/images/moments/moment-2.jpeg"
        variant="dark"
        showLabel
        priority
        objectFit="cover"
        className="!absolute inset-0 h-full w-full"
      />

      {/* Atmospheric Dark Gradient Scrim for Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-[#111111]"
      />

      <div className="relative z-10 flex w-full max-w-[420px] flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="font-ui text-[10px] font-medium tracking-[0.22em] text-[#DED8CE] uppercase sm:text-[11px]"
        >
          {INVITATION_CONFIG.saveTheDate.eyebrow}
        </motion.p>

        {/* Heading: Remember the Date */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-display mt-4 text-[40px] leading-[1.12] font-bold italic text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-[46px]"
        >
          <span className="block">
            {INVITATION_CONFIG.saveTheDate.headingLine1}
          </span>
          <span className="block">
            {INVITATION_CONFIG.saveTheDate.headingLine2}
          </span>
        </motion.h2>

        {/* Interactive Gold Scratch-to-Reveal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative mt-8 w-full max-w-[300px] sm:max-w-[320px]"
        >
          <div
            tabIndex={isRevealed ? -1 : 0}
            role={isRevealed ? undefined : "button"}
            aria-label={
              isRevealed
                ? `Wedding date revealed: ${INVITATION_CONFIG.saveTheDate.weekday}, ${INVITATION_CONFIG.saveTheDate.day} ${INVITATION_CONFIG.saveTheDate.month} ${INVITATION_CONFIG.saveTheDate.year}`
                : "Scratch card to reveal the wedding date. Press Enter to reveal."
            }
            onKeyDown={(e) => {
              if (!isRevealed && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                triggerReveal();
              }
            }}
            className={`relative flex h-[310px] w-full flex-col items-center justify-center overflow-hidden rounded-[18px] px-6 py-5 transition-all duration-700 focus:ring-2 focus:ring-[#E8B647] focus:outline-none ${
  isRevealed
    ? "border-[1.5px] border-[#E8B647]/70 bg-[#181715]/60 shadow-[0_0_26px_rgba(232,182,71,0.25)] backdrop-blur-[2px]"
    : "border border-[#E8B647]/45 bg-[#181715] shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
}`}
          >
            {/* Revealed Date Content */}
            
{/* Revealed Reception & Wedding Dates */}
<div className="flex w-full flex-col items-center justify-center text-center select-none">

  {/* Reception Details */}
{INVITATION_CONFIG.eventsSection.events
  .filter((event) => event.id === "reception")
  .map((event) => (
    <div
      key={event.id}
      className="flex flex-col items-center"
    >
      <span className="font-ui text-[9px] font-semibold tracking-[0.25em] text-[#E8C77E] uppercase">
        {event.type}
      </span>

      <span className="font-display mt-1 text-[32px] leading-none font-bold text-white">
        {event.day}
      </span>

      <span className="font-editorial mt-1 text-[12px] tracking-[0.18em] text-white uppercase">
        {event.month} {event.year}
      </span>

      <span className="font-editorial mt-1 text-[11px] text-[#DED8CE]">
        {event.weekday} · {event.time}
      </span>

      <p className="font-ui mt-3 text-[10px] tracking-[0.16em] text-[#E8C77E] uppercase">
        {event.venueLine1} · {event.address}
      </p>
    </div>
  ))}

  {/* Elegant Divider */}
  <div className="my-3 h-px w-16 bg-[#E8B647]/60" />

  {/* Wedding Details */}
{INVITATION_CONFIG.eventsSection.events
  .filter((event) => event.id === "marriage")
  .map((event) => (
    <div
      key={event.id}
      className="flex flex-col items-center"
    >
      <span className="font-ui text-[9px] font-semibold tracking-[0.25em] text-[#E8C77E] uppercase">
        {event.type}
      </span>

      <span className="font-display mt-1 text-[32px] leading-none font-bold text-white">
        {event.day}
      </span>

      <span className="font-editorial mt-1 text-[12px] tracking-[0.18em] text-white uppercase">
        {event.month} {event.year}
      </span>

      <span className="font-editorial mt-1 text-[11px] text-[#DED8CE]">
        {event.weekday} · {event.time}
      </span>

      {/* Venue */}
      <p className="font-ui mt-3 text-[10px] tracking-[0.16em] text-[#E8C77E] uppercase">
        {event.venueLine1} · {event.address}
      </p>
    </div>
  ))}

</div>


            {/* Interactive Scratch Foil Canvas */}
            <AnimatePresence>
              {!isRevealed && (
                <motion.canvas
                  ref={canvasRef}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="absolute inset-0 z-20 h-full w-full cursor-grab touch-none rounded-[17px] active:cursor-grabbing"
                />
              )}
            </AnimatePresence>

            {/* Glowing White Heart Particle Celebration */}
            <AnimatePresence>
              {showHearts && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 overflow-visible"
                >
                  {HEART_PARTICLES.map((particle) => (
                    <motion.span
                      key={particle.id}
                      initial={{
                        opacity: 0,
                        scale: 0.3,
                        y: 8,
                        x: 0,
                      }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0.4, 1.15, 1, 0.7],
                        y: -52,
                        x: particle.driftX,
                      }}
                      transition={{
                        duration: 1.9,
                        delay: particle.delay,
                        ease: "easeOut",
                      }}
                      style={{
                        left: particle.x,
                        top: particle.y,
                        width: particle.size,
                        height: particle.size,
                      }}
                      className="absolute text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-full w-full"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </motion.span>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Countdown Heading */}
        <motion.h3
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display mt-11 text-[38px] leading-[1.12] font-bold italic text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-[42px]"
        >
          <span className="block">
            {INVITATION_CONFIG.countdown.headingLine1}
          </span>
          <span className="block">
            {INVITATION_CONFIG.countdown.headingLine2}
          </span>
        </motion.h3>

        {/* 4 Frosted Glass Countdown Boxes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="mt-7 grid w-full max-w-[360px] grid-cols-4 gap-2.5 sm:max-w-[390px] sm:gap-3"
        >
        {countdownItems.map((item) => (
  <div
    key={item.label}
    className="flex flex-col items-center justify-center rounded-[12px] border border-[#E8C77E]/30 bg-[#181715]/45 px-1.5 py-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-[5px] transition-all duration-300 hover:border-[#E8C77E]/60 hover:bg-[#181715]/60 sm:py-4"
  >
    <span className="font-display text-[26px] leading-none font-semibold text-white tabular-nums drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)] sm:text-[30px]">
      {item.value}
    </span>

    <span className="font-ui mt-2 text-[8.5px] font-medium tracking-[0.16em] text-[#E8C77E] uppercase sm:text-[9px]">
      {item.label}
    </span>
  </div>
))}
        </motion.div>
      </div>
    </section>
  );
}

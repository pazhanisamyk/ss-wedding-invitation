
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";

interface AudioToggleProps {
  autoStart?: boolean;
}

export function AudioToggle({ autoStart = false }: AudioToggleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioSrc = INVITATION_CONFIG.audio.src;

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !audioSrc || !autoStart) return;

    audio.play().catch((error) => {
      console.warn("Wedding music autoplay was blocked:", error);
      setIsPlaying(false);
    });
  }, [autoStart, audioSrc]);

  const toggleAudio = async () => {
    const audio = audioRef.current;

    if (!audio || !audioSrc) {
      console.warn("Wedding audio file is not configured.");
      return;
    }

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch (error) {
      console.error("Unable to play wedding music:", error);
      setIsPlaying(false);
    }
  };

  if (!audioSrc) return null;

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          console.error("Failed to load wedding music:", audioSrc);
        }}
      />

      <motion.button
        type="button"
        onClick={toggleAudio}
        aria-label={INVITATION_CONFIG.audio.label}
        aria-pressed={isPlaying}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.35 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A46D] bg-[#F7F4ED] text-[#1A1816] shadow-[0_6px_20px_rgba(0,0,0,0.35)] hover:bg-white focus:ring-2 focus:ring-[#E7AE23] focus:outline-none"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 fill-current" strokeWidth={2.2} />
        ) : (
          <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={2.2} />
        )}
      </motion.button>
    </>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/data/invitation";

interface AudioToggleProps {
  /** Automatically attempt playback once the envelope is opened */
  autoStart?: boolean;
}

/**
 * Floating circular play/pause button pinned to the bottom-right corner
 * matching the reference video (00:06–00:22).
 */
export function AudioToggle({ autoStart = false }: AudioToggleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!autoStart) return;
    const audioEl = audioRef.current;
    if (audioEl && INVITATION_CONFIG.audio.src) {
      audioEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(true);
    }
  }, [autoStart]);

  const toggleAudio = () => {
    const audioEl = audioRef.current;
    if (audioEl && INVITATION_CONFIG.audio.src) {
      if (isPlaying) {
        audioEl.pause();
        setIsPlaying(false);
      } else {
        audioEl
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      return;
    }

    setIsPlaying((prev) => !prev);
  };

  return (
    <>
      {INVITATION_CONFIG.audio.src ? (
        <audio
          ref={audioRef}
          src={INVITATION_CONFIG.audio.src}
          loop
          preload="none"
        />
      ) : null}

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
        className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-[#F7F4ED] text-[#1A1816] shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-colors hover:bg-white focus:ring-2 focus:ring-[#E7AE23] focus:outline-none"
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

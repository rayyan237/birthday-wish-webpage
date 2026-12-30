"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";

interface FinalSceneProps {
  onReplay: () => void;
}

export function FinalScene({ onReplay }: FinalSceneProps) {
  useEffect(() => {
    const end = Date.now() + 1400;
    let rafId = 0;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: ["#d82e5c", "#f4a6be", "#ffe08a", "#ffffff"],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: ["#d82e5c", "#f4a6be", "#ffe08a", "#ffffff"],
      });
      if (Date.now() < end) {
        rafId = requestAnimationFrame(frame);
      }
    };
    frame();

    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleReplay = () => {
    birthdayAudio.playClick();
    onReplay();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[100svh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      {/* Square Keepsake Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 16 }}
        className="relative flex aspect-square w-full max-w-[260px] sm:max-w-[300px] items-center justify-center rounded-3xl bg-white/95 p-5 shadow-card ring-1 ring-berry-500/10"
      >
        <motion.img
          src="/images/final-bears.jpg"
          alt="Cute white bear holding a strawberry cake and brown bear holding a yellow gift"
          draggable={false}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="blend-multiply h-full w-full select-none object-contain"
        />

        {/* Floating pink heart corner badge */}
        <motion.span
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-2.5 -top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-berry-400 to-berry-600 text-white shadow-romantic ring-2 ring-white"
        >
          <Heart className="h-4 w-4 fill-white" />
        </motion.span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 18 }}
        className="mt-7 font-script text-4xl sm:text-5xl text-berry-500 flex items-center gap-2"
      >
        <span>{BIRTHDAY_CONFIG.finalTitle}</span>
        <Heart className="h-6 w-6 sm:h-7 sm:w-7 fill-berry-500 text-berry-500 inline-block" />
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.34 }}
        className="mt-2 font-serif text-base sm:text-lg text-berry-800/85"
      >
        {BIRTHDAY_CONFIG.finalSubtitle}
        <br />
        <span className="font-semibold text-berry-700">
          {BIRTHDAY_CONFIG.recipientName}!
        </span>
      </motion.p>

      <motion.button
        type="button"
        onClick={handleReplay}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48, type: "spring", stiffness: 240, damping: 18 }}
        whileHover={{ scale: 1.07, y: -2 }}
        whileTap={{ scale: 0.93 }}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/90 px-6 py-2.5 text-sm font-semibold text-berry-700 shadow-soft ring-1 ring-berry-500/20 backdrop-blur-md transition-colors hover:bg-white"
      >
        <RotateCcw className="h-4 w-4 text-berry-500" />
        <span>Replay</span>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-10 font-handwriting text-lg text-berry-700/60"
      >
        Made just for you — {BIRTHDAY_CONFIG.senderName}
      </motion.p>
    </motion.section>
  );
}

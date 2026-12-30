"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";

interface GiftSceneProps {
  onNext: () => void;
}

export function GiftScene({ onNext }: GiftSceneProps) {
  const [opening, setOpening] = useState(false);

  // Subtle celebratory confetti drift matching the video
  useEffect(() => {
    const timer = window.setTimeout(() => {
      confetti({
        particleCount: 18,
        spread: 110,
        startVelocity: 16,
        gravity: 0.45,
        origin: { x: 0.5, y: 0.15 },
        colors: ["#f4a6be", "#d82e5c", "#ffe08a", "#9be0bd", "#89d0f5", "#b8b6ea"],
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenGift = () => {
    if (opening) return;
    setOpening(true);
    birthdayAudio.playChime();

    confetti({
      particleCount: 75,
      spread: 95,
      startVelocity: 36,
      origin: { y: 0.54 },
      colors: ["#d82e5c", "#f4a6be", "#ffe08a", "#ffffff", "#89d0f5", "#9be0bd"],
    });

    window.setTimeout(() => {
      onNext();
    }, 750);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, scale: 0.96 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pt-6 pb-16 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="font-script text-5xl sm:text-6xl text-berry-700"
      >
        {BIRTHDAY_CONFIG.giftTitle}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-2 font-serif italic text-sm sm:text-base text-berry-800/70"
      >
        Tap the gift
      </motion.p>

      <motion.button
        type="button"
        onClick={handleOpenGift}
        aria-label="Tap to open your final birthday gift"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={
          opening
            ? { scale: 1.32, opacity: 0, rotate: 6 }
            : { opacity: 1, scale: 1 }
        }
        whileHover={!opening ? { scale: 1.08 } : undefined}
        whileTap={!opening ? { scale: 0.92 } : undefined}
        transition={{ type: "spring", stiffness: 240, damping: 16 }}
        className="relative mt-6 cursor-pointer focus:outline-none"
      >
        <img
          src="/images/gift-box.png"
          alt="Pink striped birthday gift box with a bow"
          draggable={false}
          className={`h-44 w-44 sm:h-56 sm:w-56 select-none object-contain drop-shadow-[0_14px_24px_rgba(122,36,61,0.16)] ${
            !opening ? "animate-wiggle-gift" : ""
          }`}
        />

        {/* Pulsing berry notification badge ("1") inspired by the video */}
        {!opening && (
          <span className="animate-pulse-badge absolute right-2 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-berry-400 to-berry-600 text-xs font-bold text-white shadow-romantic ring-2 ring-white">
            1
          </span>
        )}
      </motion.button>
    </motion.section>
  );
}

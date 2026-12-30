"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";

interface HeroSceneProps {
  onNext: () => void;
}

const NO_OFFSETS = [
  { x: 52, y: -16, rotate: 8 },
  { x: -38, y: 26, rotate: -10 },
  { x: 74, y: 18, rotate: 12 },
  { x: -56, y: -22, rotate: -7 },
  { x: 30, y: 34, rotate: 6 },
];

export function HeroScene({ onNext }: HeroSceneProps) {
  const [dodgeIndex, setDodgeIndex] = useState(-1);
  const [noHint, setNoHint] = useState("");

  const dodgeNo = useCallback(() => {
    birthdayAudio.playClick();
    setDodgeIndex((prev) => {
      const next = (prev + 1) % NO_OFFSETS.length;
      if (next === 1) setNoHint("Nice try!");
      else if (next === 3) setNoHint("You know you want to say Yes");
      else if (next === 4) setNoHint("Only Yes works here");
      else setNoHint("");
      return next;
    });
  }, []);

  const currentOffset = dodgeIndex >= 0 ? NO_OFFSETS[dodgeIndex] : { x: 0, y: 0, rotate: 0 };

  const handleYes = () => {
    birthdayAudio.playChime();
    birthdayAudio.startMusic();
    onNext();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pt-6 pb-16 text-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.08 }}
        className="font-script text-4xl leading-[1.08] text-berry-700 sm:text-6xl md:text-7xl drop-shadow-[0_2px_10px_rgba(255,255,255,0.6)]"
      >
        Happy Birthday,
        <br />
        <span className="text-berry-500">{BIRTHDAY_CONFIG.recipientName}</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 170, damping: 16, delay: 0.18 }}
        className="relative my-2 w-full max-w-[260px] sm:max-w-[310px] md:max-w-[350px]"
      >
        <motion.img
          src="/images/hero-bears.png"
          alt="Cute brown bear and panda celebrating with a birthday cake"
          draggable={false}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto max-h-[38svh] w-auto select-none object-contain drop-shadow-[0_12px_20px_rgba(122,36,61,0.12)]"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.45 }}
        className="font-serif text-base sm:text-lg text-berry-800/90"
      >
        {BIRTHDAY_CONFIG.heroQuestion}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.45 }}
        className="relative mt-4 flex items-center justify-center gap-4"
      >
        <motion.button
          type="button"
          onClick={handleYes}
          whileHover={{ scale: 1.07, y: -2 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: "spring", stiffness: 450, damping: 20 }}
          className="min-w-[116px] rounded-xl bg-gradient-to-b from-berry-400 to-berry-600 px-8 py-3 text-base font-semibold text-white shadow-romantic ring-1 ring-white/40 transition-shadow hover:shadow-[0_20px_40px_-12px_rgba(216,46,92,0.45)]"
        >
          Yes
        </motion.button>

        <motion.button
          type="button"
          onMouseEnter={dodgeNo}
          onFocus={dodgeNo}
          onClick={dodgeNo}
          animate={{
            x: currentOffset.x,
            y: currentOffset.y,
            rotate: currentOffset.rotate,
          }}
          transition={{ type: "spring", stiffness: 380, damping: 18 }}
          className="min-w-[116px] rounded-xl bg-white/95 px-8 py-3 text-base font-semibold text-berry-700 shadow-soft ring-1 ring-berry-500/20 transition-colors hover:bg-white"
        >
          No
        </motion.button>
      </motion.div>

      <div className="mt-4 h-5">
        {noHint && (
          <motion.span
            key={noHint}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-medium text-berry-600/80"
          >
            {noHint}
          </motion.span>
        )}
      </div>
    </motion.section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";

interface BouquetSceneProps {
  onNext: () => void;
}

export function BouquetScene({ onNext }: BouquetSceneProps) {
  const handleContinue = () => {
    birthdayAudio.playClick();
    onNext();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[100svh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="font-script text-4xl sm:text-5xl md:text-6xl text-berry-700"
      >
        {BIRTHDAY_CONFIG.bouquetTitle}{" "}
        <span aria-hidden="true" className="inline-block animate-float-slow">
          🌹
        </span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.82, rotate: -4 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 15, delay: 0.14 }}
        className="relative my-6 w-full max-w-[270px] sm:max-w-[320px] md:max-w-[360px]"
      >
        <motion.img
          src="/images/rose-bouquet.jpg"
          alt="A romantic bouquet of red roses wrapped in cream paper with a red satin ribbon"
          draggable={false}
          animate={{ y: [0, -8, 0], rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="blend-multiply h-auto w-full select-none object-contain"
        />
      </motion.div>

      <motion.button
        type="button"
        onClick={handleContinue}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.35 }}
        whileHover={{ scale: 1.07, y: -2 }}
        whileTap={{ scale: 0.93 }}
        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-400 to-berry-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-romantic ring-1 ring-white/40 transition-shadow hover:shadow-[0_20px_40px_-12px_rgba(216,46,92,0.45)]"
      >
        <span>Continue</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </motion.button>
    </motion.section>
  );
}

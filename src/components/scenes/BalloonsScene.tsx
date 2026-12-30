"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";

interface BalloonsSceneProps {
  onNext: () => void;
}

interface BalloonDef {
  id: number;
  word: string;
  bodyStart: string;
  bodyEnd: string;
  highlight: string;
  ribbon: string;
  confettiColor: string;
  delay: number;
}

const BALLOONS: BalloonDef[] = [
  {
    id: 0,
    word: BIRTHDAY_CONFIG.balloonWords[0],
    bodyStart: "#89d0f5",
    bodyEnd: "#419ee0",
    highlight: "#e3f5ff",
    ribbon: "#3b8ecc",
    confettiColor: "#5eb8f2",
    delay: 0,
  },
  {
    id: 1,
    word: BIRTHDAY_CONFIG.balloonWords[1],
    bodyStart: "#f9cdd9",
    bodyEnd: "#e39cb2",
    highlight: "#fff2f6",
    ribbon: "#cf7d98",
    confettiColor: "#f0a6be",
    delay: 0.45,
  },
  {
    id: 2,
    word: BIRTHDAY_CONFIG.balloonWords[2],
    bodyStart: "#9be0bd",
    bodyEnd: "#4fa87e",
    highlight: "#e8fbf1",
    ribbon: "#428f6a",
    confettiColor: "#6ec99d",
    delay: 0.9,
  },
  {
    id: 3,
    word: BIRTHDAY_CONFIG.balloonWords[3],
    bodyStart: "#b8b6ea",
    bodyEnd: "#7d77c8",
    highlight: "#f0efff",
    ribbon: "#655fb3",
    confettiColor: "#9a95dc",
    delay: 1.35,
  },
];

function BalloonSVG({ b }: { b: BalloonDef }) {
  const gradId = `balloon-grad-${b.id}`;
  return (
    <svg
      viewBox="0 0 120 175"
      className="h-32 w-24 sm:h-40 sm:w-28 drop-shadow-[0_12px_18px_rgba(122,36,61,0.14)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor={b.highlight} />
          <stop offset="45%" stopColor={b.bodyStart} />
          <stop offset="100%" stopColor={b.bodyEnd} />
        </radialGradient>
      </defs>

      {/* Flowing ribbon strings */}
      <path
        d="M60 112 C48 132, 68 148, 52 170"
        fill="none"
        stroke={b.ribbon}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M60 112 C72 134, 54 146, 68 168"
        fill="none"
        stroke={b.ribbon}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Balloon body */}
      <ellipse cx="60" cy="58" rx="41" ry="48" fill={`url(#${gradId})`} />

      {/* Watercolor glossy highlight */}
      <ellipse
        cx="44"
        cy="39"
        rx="10"
        ry="17"
        transform="rotate(-22 44 39)"
        fill="rgba(255,255,255,0.52)"
      />
      <circle cx="38" cy="60" r="3.5" fill="rgba(255,255,255,0.36)" />

      {/* Cute little daisy dot on the tie area (inspired by video) */}
      <circle cx="60" cy="86" r="10" fill="rgba(255,255,255,0.85)" />
      <circle cx="60" cy="86" r="4.5" fill="#f5cf6e" />

      {/* Balloon knot & bow */}
      <path
        d="M54 106 L66 106 L62 113 L58 113 Z"
        fill={b.bodyEnd}
      />
      <path
        d="M60 110 C48 104, 42 115, 52 118 C56 119, 59 114, 60 110 Z"
        fill={b.ribbon}
      />
      <path
        d="M60 110 C72 104, 78 115, 68 118 C64 119, 61 114, 60 110 Z"
        fill={b.ribbon}
      />
    </svg>
  );
}

export function BalloonsScene({ onNext }: BalloonsSceneProps) {
  const [popped, setPopped] = useState<number[]>([]);
  const advancedRef = useRef(false);

  const allPopped = popped.length === BALLOONS.length;

  useEffect(() => {
    if (allPopped && !advancedRef.current) {
      advancedRef.current = true;
      birthdayAudio.playChime();
      confetti({
        particleCount: 45,
        spread: 70,
        origin: { y: 0.55 },
        colors: ["#d82e5c", "#f4a6be", "#89d0f5", "#9be0bd", "#b8b6ea", "#ffe08a"],
      });
      const timer = window.setTimeout(() => {
        onNext();
      }, 1750);
      return () => window.clearTimeout(timer);
    }
  }, [allPopped, onNext]);

  const handlePop = (b: BalloonDef, e: React.MouseEvent<HTMLButtonElement>) => {
    if (popped.includes(b.id)) return;
    birthdayAudio.playPop();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 22,
      spread: 58,
      startVelocity: 24,
      scalar: 0.85,
      origin: { x, y },
      colors: [b.confettiColor, "#ffffff", "#f9cdd9", "#ffe08a"],
    });

    setPopped((prev) => [...prev, b.id]);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, scale: 0.97 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pt-6 pb-16 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="font-sans text-2xl font-bold tracking-tight text-berry-500 sm:text-3xl md:text-4xl"
      >
        Pop all 4 balloons
      </motion.h2>

      <p className="mt-1.5 text-xs sm:text-sm text-berry-800/65">
        {allPopped ? "Yes, truly you!" : `Tap each balloon (${popped.length}/4)`}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 sm:gap-x-14 sm:gap-y-6">
        {BALLOONS.map((b) => {
          const isPopped = popped.includes(b.id);
          return (
            <div
              key={b.id}
              className="relative flex h-32 w-24 sm:h-40 sm:w-32 items-center justify-center"
            >
              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key={`balloon-${b.id}`}
                    type="button"
                    onClick={(e) => handlePop(b, e)}
                    aria-label={`Pop balloon ${b.id + 1}`}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      y: [0, -8, 0],
                      rotate: [-1.5, 1.5, -1.5],
                    }}
                    exit={{ scale: 1.45, opacity: 0, transition: { duration: 0.16 } }}
                    whileHover={{ scale: 1.09, y: -6 }}
                    whileTap={{ scale: 0.88 }}
                    transition={{
                      scale: { type: "spring", stiffness: 320, damping: 18 },
                      y: { duration: 3.1 + b.delay * 0.4, repeat: Infinity, ease: "easeInOut", delay: b.delay },
                      rotate: { duration: 3.8 + b.delay * 0.3, repeat: Infinity, ease: "easeInOut", delay: b.delay },
                    }}
                    className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-berry-400 rounded-full"
                  >
                    <BalloonSVG b={b} />
                  </motion.button>
                ) : (
                  <motion.span
                    key={`word-${b.id}`}
                    initial={{ scale: 0.4, opacity: 0, y: 8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14 }}
                    className="font-script text-4xl sm:text-5xl font-bold text-berry-500 select-none"
                  >
                    {b.word}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {allPopped && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="mt-6 font-script text-2xl sm:text-3xl text-berry-700"
        >
          You are so special
        </motion.p>
      )}
    </motion.section>
  );
}

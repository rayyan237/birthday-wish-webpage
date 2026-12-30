"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";

interface EnvelopeSceneProps {
  onNext: () => void;
}

export function EnvelopeScene({ onNext }: EnvelopeSceneProps) {
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const letterRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    if (stage !== "closed") return;
    birthdayAudio.playChime();
    setStage("opening");
    window.setTimeout(() => {
      setStage("open");
    }, 680);
  };

  const handleScrollLetter = () => {
    birthdayAudio.playClick();
    if (!letterRef.current) return;
    letterRef.current.scrollBy({ top: 180, behavior: "smooth" });
  };

  const handleNext = () => {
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
        className="font-serif text-3xl sm:text-4xl md:text-5xl text-berry-700"
      >
        {BIRTHDAY_CONFIG.envelopeTitle}
      </motion.h2>

      <AnimatePresence mode="wait">
        {stage !== "open" ? (
          <motion.div
            key="envelope-wrapper"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.84, y: 24 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            className="mt-4 flex flex-col items-center"
          >
            <p className="font-serif italic text-sm text-berry-800/65 mb-10">
              Tap to open
            </p>

            {/* Cream & Gold Trimmed 3D Envelope */}
            <motion.button
              type="button"
              onClick={handleOpen}
              aria-label="Tap to open the birthday letter envelope"
              whileHover={stage === "closed" ? { scale: 1.04, y: -4 } : undefined}
              whileTap={stage === "closed" ? { scale: 0.96 } : undefined}
              animate={
                stage === "closed"
                  ? { y: [0, -6, 0] }
                  : { scale: 1.02 }
              }
              transition={
                stage === "closed"
                  ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.4 }
              }
              className="perspective-1000 relative h-52 w-[310px] sm:h-60 sm:w-[360px] cursor-pointer focus:outline-none"
            >
              {/* Inner envelope backing */}
              <div className="relative h-full w-full rounded-md bg-gradient-to-b from-[#f6e4e7] to-[#fffaf4] shadow-[0_24px_45px_-16px_rgba(122,36,61,0.28)] ring-2 ring-[#cfa95c]/80">
                {/* Inner letter peeking out during opening */}
                <motion.div
                  initial={{ y: 0, opacity: 0.85 }}
                  animate={
                    stage === "opening"
                      ? { y: -58, opacity: 1 }
                      : { y: 0, opacity: 0.85 }
                  }
                  transition={{ delay: 0.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-4 top-3 bottom-3 rounded-sm bg-[#fffdf9] shadow-sm ring-1 ring-[#e6d5bc]"
                />

                {/* Left, Right & Bottom Envelope Folds with subtle gold seam */}
                <svg
                  viewBox="0 0 360 240"
                  className="pointer-events-none absolute inset-0 h-full w-full rounded-md"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon points="0,0 180,130 0,240" fill="#fffaf3" stroke="#cfa95c" strokeWidth="2.5" />
                  <polygon points="360,0 180,130 360,240" fill="#faf3e8" stroke="#cfa95c" strokeWidth="2.5" />
                  <polygon points="0,240 180,115 360,240" fill="#fffdf8" stroke="#cfa95c" strokeWidth="2.5" />
                </svg>

                {/* Top Blush-Pink Flap with 3D Flip */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={stage === "opening" ? { rotateX: 180 } : { rotateX: 0 }}
                  transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformOrigin: "top center", zIndex: stage === "opening" ? 1 : 20 }}
                  className="absolute inset-x-0 top-0 h-[56%] preserve-3d"
                >
                  <svg
                    viewBox="0 0 360 135"
                    className="h-full w-full drop-shadow-[0_4px_10px_rgba(142,36,68,0.12)]"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="flap-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f3d2d4" />
                        <stop offset="100%" stopColor="#e8bec2" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,0 L360,0 L196,120 Q180,132 164,120 Z"
                      fill="url(#flap-grad)"
                      stroke="#cfa95c"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleOpen}
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-berry-700/80"
            >
              Tap to open
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="letter-wrapper"
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 170, damping: 18 }}
            className="mt-6 flex w-full max-w-[380px] sm:max-w-[440px] flex-col items-center"
          >
            {/* Cream Handwritten Letter Card */}
            <div className="relative w-full rounded-2xl bg-[#fffdf8] p-6 sm:p-8 text-left shadow-card ring-1 ring-[#e6d7c4]">
              {/* Top-right floating berry scroll helper button (as in video) */}
              <motion.button
                type="button"
                onClick={handleScrollLetter}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Scroll letter down"
                className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-berry-500 text-white shadow-soft transition-colors hover:bg-berry-600"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.button>

              <div
                ref={letterRef}
                data-lenis-prevent
                className="letter-scroll max-h-[360px] sm:max-h-[400px] overflow-y-auto pr-4 pb-12"
              >
                <p className="font-handwriting text-2xl sm:text-[26px] font-bold text-berry-700">
                  {BIRTHDAY_CONFIG.letterGreeting}
                </p>

                <div className="mt-4 space-y-4 font-handwriting text-xl sm:text-[22px] leading-[1.45] text-[#4e2a35]">
                  {BIRTHDAY_CONFIG.letterParagraphs.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + i * 0.08, duration: 0.45 }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-6 font-handwriting text-xl sm:text-[22px] text-berry-700">
                  <p>{BIRTHDAY_CONFIG.letterClosing}</p>
                  <p className="font-bold text-berry-500">
                    {BIRTHDAY_CONFIG.senderName} ❤️
                  </p>
                </div>
              </div>

              {/* Tiny cute kittens sticker in bottom-right corner */}
              <img
                src="/images/letter-sticker.jpg"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="blend-multiply pointer-events-none absolute bottom-2.5 right-3 h-16 w-16 sm:h-[72px] sm:w-[72px] select-none object-contain"
              />
            </div>

            <motion.button
              type="button"
              onClick={handleNext}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.4 }}
              whileHover={{ scale: 1.07, y: -2 }}
              whileTap={{ scale: 0.93 }}
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-400 to-berry-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-romantic ring-1 ring-white/40 transition-shadow hover:shadow-[0_20px_40px_-12px_rgba(216,46,92,0.45)]"
            >
              <span>One last surprise</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

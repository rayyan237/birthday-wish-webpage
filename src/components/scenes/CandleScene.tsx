"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";

interface CandleSceneProps {
  onNext: () => void;
  onDimChange: (dimmed: boolean) => void;
}

export function CandleScene({ onNext, onDimChange }: CandleSceneProps) {
  const [isLit, setIsLit] = useState(true);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const blownRef = useRef(false);

  const stopMic = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
  }, []);

  const blowOut = useCallback(() => {
    if (blownRef.current) return;
    blownRef.current = true;
    stopMic();
    setIsLit(false);
    onDimChange(true);
    birthdayAudio.playChime();

    confetti({
      particleCount: 28,
      spread: 60,
      scalar: 0.75,
      origin: { y: 0.45 },
      colors: ["#ffe6a7", "#ffd1dc", "#ffffff", "#f4a6be"],
    });

    window.setTimeout(() => {
      onDimChange(false);
      onNext();
    }, 3100);
  }, [onDimChange, onNext, stopMic]);

  const startMic = async () => {
    if (micActive || !isLit) return;
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMicError(true);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);
      setMicError(false);

      let loudFrames = 0;
      const checkVolume = () => {
        if (blownRef.current) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          sum += data[i];
        }
        const avg = sum / data.length;

        if (avg > 48) {
          loudFrames += 1;
          if (loudFrames >= 5) {
            blowOut();
            return;
          }
        } else {
          loudFrames = Math.max(0, loudFrames - 1);
        }

        rafRef.current = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch {
      setMicError(true);
    }
  };

  useEffect(() => {
    return () => {
      stopMic();
      onDimChange(false);
    };
  }, [stopMic, onDimChange]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-[100svh] w-full flex-col items-center justify-center px-5 py-12 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className={`font-serif text-3xl sm:text-4xl md:text-5xl transition-colors duration-700 ${
          isLit ? "text-berry-700" : "text-rose-100"
        }`}
      >
        Blow the candle, {BIRTHDAY_CONFIG.recipientName}
      </motion.h2>

      {/* Interactive Chocolate Cake with Candle */}
      <button
        type="button"
        onClick={blowOut}
        aria-label={isLit ? "Tap to blow out the candle" : "Candle blown out"}
        className="group relative mt-10 mb-8 flex cursor-pointer flex-col items-center focus:outline-none"
      >
        {/* Warm glow behind candle */}
        <AnimatePresence>
          {isLit && (
            <motion.div
              key="glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, scale: [1, 1.08, 1] }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-6 h-36 w-36 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,212,112,0.52) 0%, rgba(255,180,100,0.18) 48%, rgba(255,180,100,0) 75%)",
              }}
            />
          )}
        </AnimatePresence>

        {/* Smoke wisps after blowing out */}
        {!isLit && (
          <div className="pointer-events-none absolute -top-2 flex flex-col items-center">
            <span className="h-5 w-5 rounded-full bg-white/45 blur-[5px] animate-smoke-rise" />
            <span
              className="h-4 w-4 rounded-full bg-white/35 blur-[4px] animate-smoke-rise"
              style={{ animationDelay: "0.28s" }}
            />
          </div>
        )}

        {/* Candle + Cake SVG */}
        <svg
          viewBox="0 0 280 230"
          className="h-52 w-64 sm:h-60 sm:w-72 overflow-visible drop-shadow-[0_18px_28px_rgba(78,24,40,0.22)] transition-transform duration-300 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Flame */}
          {isLit && (
            <g className="origin-[140px_76px] animate-flicker">
              <ellipse cx="140" cy="56" rx="11" ry="20" fill="#ffba3d" opacity="0.95" />
              <ellipse cx="140" cy="60" rx="6" ry="12" fill="#fff4b8" />
            </g>
          )}

          {/* Wick */}
          <rect x="138.5" y="72" width="3" height="10" rx="1.5" fill="#2d1c16" />

          {/* Tall red candle */}
          <rect x="131" y="80" width="18" height="62" rx="4" fill="#a82138" />
          <rect x="134" y="80" width="4" height="62" rx="2" fill="#d4435c" opacity="0.55" />

          {/* Ceramic plate */}
          <ellipse cx="140" cy="198" rx="108" ry="18" fill="#e8dfe2" />
          <ellipse cx="140" cy="193" rx="104" ry="15" fill="#ffffff" />

          {/* Chocolate cake base */}
          <path
            d="M52 146 L228 146 L228 180 C228 194, 52 194, 52 180 Z"
            fill="#4d261a"
          />

          {/* Dripping vanilla frosting top */}
          <path
            d="M52 146 C52 128, 228 128, 228 146 L228 158 C218 172, 206 168, 198 158 C188 148, 180 174, 168 172 C156 170, 152 152, 140 162 C128 172, 118 152, 108 164 C96 176, 86 154, 74 166 C64 174, 54 164, 52 156 Z"
            fill="#f7f1e3"
          />
          <ellipse cx="140" cy="142" rx="88" ry="16" fill="#fffaf0" />
          {/* Tiny shadow around candle base */}
          <ellipse cx="140" cy="142" rx="12" ry="4" fill="#e7dcc8" />
        </svg>

        {/* Dreamy wish overlay text */}
        <AnimatePresence>
          {!isLit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.25 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center pt-10"
            >
              <p className="wish-glow rounded-2xl bg-[#2a121b]/40 px-5 py-2.5 backdrop-blur-[3px] font-script text-3xl sm:text-5xl text-white leading-tight">
                Close your eyes
                <br />
                &amp; make a wish
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Bottom Mic Pill */}
      <AnimatePresence>
        {isLit && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex flex-col items-center gap-2.5"
          >
            <motion.button
              type="button"
              onClick={startMic}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              className="flex items-center gap-2.5 rounded-full bg-white/85 px-6 py-3 text-sm font-semibold text-berry-700 shadow-soft backdrop-blur-md ring-1 ring-berry-500/15 hover:bg-white"
            >
              {micActive ? (
                <>
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-berry-500" />
                  <span>Listening... blow softly!</span>
                </>
              ) : micError ? (
                <>
                  <MicOff className="h-4 w-4 text-berry-500" />
                  <span>Mic unavailable — tap the cake</span>
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4 text-berry-500" />
                  <span>Blow into the mic</span>
                </>
              )}
            </motion.button>

            <button
              type="button"
              onClick={blowOut}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-berry-700/70 underline-offset-4 hover:text-berry-600 hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>or tap the candle to blow it out</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

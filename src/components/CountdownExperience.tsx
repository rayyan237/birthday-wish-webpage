"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CalendarHeart, Gift, Heart, Lock, Mail, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { COUNTDOWN_CONFIG } from "@/config/birthday";
import { birthdayAudio } from "@/lib/audio";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { ThreeBackground } from "./ThreeBackground";
import { AudioToggle } from "./AudioToggle";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
}

function getTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, ended: false };
}

const TEASERS = [
  { icon: Sparkles, label: "Sweet surprises", desc: "Little moments crafted just for you" },
  { icon: Gift, label: "A wish to make", desc: "Something warm waiting to be blown out" },
  { icon: Mail, label: "A letter from the heart", desc: "Words saved for your special day" },
];

export function CountdownExperience() {
  const targetMs = new Date(COUNTDOWN_CONFIG.targetDateIso).getTime();
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(targetMs));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(getTimeLeft(targetMs));
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  useEffect(() => {
    if (mounted && timeLeft.ended) {
      confetti({
        particleCount: 55,
        spread: 80,
        origin: { y: 0.55 },
        colors: ["#d82e5c", "#f4a6be", "#ffe08a", "#ffffff"],
      });
    }
  }, [mounted, timeLeft.ended]);

  const goNext = useCallback(() => {
    birthdayAudio.playClick();
    setStep((prev) => (prev < 3 ? ((prev + 1) as 0 | 1 | 2 | 3) : prev));
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <SmoothScrollProvider>
      <main className="relative min-h-[100svh] w-full overflow-x-hidden">
        <ThreeBackground festive={timeLeft.ended} />

        <div className="relative z-20 min-h-[100svh] w-full">
          <AnimatePresence mode="wait">
            {/* Step 1: Teaser Intro */}
            {step === 0 && (
              <motion.section
                key="cd-step-0"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[100svh] flex-col items-center justify-center px-5 pt-6 pb-16 text-center"
              >
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-berry-600 shadow-soft ring-1 ring-berry-500/15">
                  <CalendarHeart className="h-3.5 w-3.5" />
                  {COUNTDOWN_CONFIG.targetDisplay}
                </span>

                <h1 className="font-script text-5xl sm:text-6xl text-berry-700">
                  Wait a little longer,
                  <br />
                  <span className="text-berry-500">{COUNTDOWN_CONFIG.recipientName}</span>
                </h1>

                <motion.img
                  src="/images/gift-box.png"
                  alt="Wrapped birthday gift waiting to open"
                  draggable={false}
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="my-5 h-40 w-40 sm:h-48 sm:w-48 select-none object-contain drop-shadow-[0_14px_22px_rgba(122,36,61,0.16)]"
                />

                <p className="max-w-xs font-serif text-base text-berry-800/85">
                  A little birthday surprise is being saved just for your special day.
                </p>

                <motion.button
                  type="button"
                  onClick={goNext}
                  whileHover={{ scale: 1.07, y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: "spring", stiffness: 420, damping: 20 }}
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-400 to-berry-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-romantic ring-1 ring-white/40"
                >
                  <span>Peek Inside</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </motion.section>
            )}

            {/* Step 2: Build-up Clues */}
            {step === 1 && (
              <motion.section
                key="cd-step-1"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[100svh] flex-col items-center justify-center px-5 pt-6 pb-16 text-center"
              >
                <h2 className="font-script text-4xl sm:text-5xl text-berry-700">
                  What&apos;s waiting for you
                </h2>
                <p className="mt-2 max-w-sm text-sm text-berry-800/75">
                  No spoilers yet — just a tiny hint of what unlocks on {COUNTDOWN_CONFIG.targetDisplay}.
                </p>

                <div className="mt-7 grid w-full max-w-md gap-3.5">
                  {TEASERS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + idx * 0.1, type: "spring", stiffness: 220, damping: 18 }}
                        className="flex items-center gap-4 rounded-2xl bg-white/85 px-5 py-4 text-left shadow-soft backdrop-blur-md ring-1 ring-berry-500/12"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-100 text-berry-500">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-semibold text-berry-700">{item.label}</p>
                          <p className="text-xs text-berry-800/70">{item.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <motion.button
                  type="button"
                  onClick={goNext}
                  whileHover={{ scale: 1.07, y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: "spring", stiffness: 420, damping: 20 }}
                  className="group mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-400 to-berry-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-romantic ring-1 ring-white/40"
                >
                  <span>See the countdown</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </motion.section>
            )}

            {/* Step 3: Live Countdown */}
            {step === 2 && (
              <motion.section
                key="cd-step-2"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[100svh] flex-col items-center justify-center px-5 pt-6 pb-16 text-center"
              >
                <h2 className="font-script text-4xl sm:text-5xl text-berry-700">
                  {timeLeft.ended ? "It's Finally Here!" : "Counting down to your day"}
                </h2>
                <p className="mt-1.5 font-serif text-sm sm:text-base text-berry-800/80">
                  {timeLeft.ended
                    ? `Happy Birthday, ${COUNTDOWN_CONFIG.recipientName}!`
                    : `Until ${COUNTDOWN_CONFIG.targetDisplay}`}
                </p>

                <div className="mt-7 grid w-full max-w-sm grid-cols-4 gap-2.5 sm:max-w-md sm:gap-3.5">
                  {[
                    { value: mounted ? pad(timeLeft.days) : "--", label: "Days" },
                    { value: mounted ? pad(timeLeft.hours) : "--", label: "Hours" },
                    { value: mounted ? pad(timeLeft.minutes) : "--", label: "Mins" },
                    { value: mounted ? pad(timeLeft.seconds) : "--", label: "Secs" },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center justify-center rounded-2xl bg-white/90 py-4 shadow-soft backdrop-blur-md ring-1 ring-berry-500/15"
                    >
                      <span className="font-serif text-2xl font-bold tabular-nums text-berry-500 sm:text-4xl">
                        {unit.value}
                      </span>
                      <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-berry-800/65">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>

                {timeLeft.ended ? (
                  <motion.a
                    href={COUNTDOWN_CONFIG.surpriseUrl}
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 420, damping: 20 }}
                    className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-400 to-berry-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-romantic ring-1 ring-white/40"
                  >
                    <span>Open Your Surprise</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </motion.a>
                ) : (
                  <motion.button
                    type="button"
                    onClick={goNext}
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 420, damping: 20 }}
                    className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-400 to-berry-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-romantic ring-1 ring-white/40"
                  >
                    <span>One more thing</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                )}
              </motion.section>
            )}

            {/* Step 4: Unlock / Come Back Soon */}
            {step === 3 && (
              <motion.section
                key="cd-step-3"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[100svh] flex-col items-center justify-center px-5 pt-6 pb-16 text-center"
              >
                <div className="relative flex aspect-square w-full max-w-[200px] sm:max-w-[230px] items-center justify-center rounded-3xl bg-white/95 p-4 shadow-card ring-1 ring-berry-500/10">
                  <motion.img
                    src="/images/hero-bears.png"
                    alt="Cute bears holding a birthday cake"
                    draggable={false}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full w-full select-none object-contain"
                  />
                  <span className="absolute -right-2.5 -top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-berry-400 to-berry-600 text-white shadow-romantic ring-2 ring-white">
                    {timeLeft.ended ? (
                      <Heart className="h-4 w-4 fill-white" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <h2 className="mt-5 font-script text-4xl sm:text-5xl text-berry-500">
                  {timeLeft.ended ? "Your Gift Is Unlocked!" : "Almost time to celebrate"}
                </h2>

                <p className="mt-2 max-w-xs font-serif text-sm sm:text-base text-berry-800/85">
                  {timeLeft.ended
                    ? `Tap below to open your birthday surprise, ${COUNTDOWN_CONFIG.recipientName}!`
                    : `Only ${timeLeft.days}d ${pad(timeLeft.hours)}h ${pad(timeLeft.minutes)}m left — bookmark this page and come back on ${COUNTDOWN_CONFIG.targetDisplay}.`}
                </p>

                {timeLeft.ended ? (
                  <motion.a
                    href={COUNTDOWN_CONFIG.surpriseUrl}
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 420, damping: 20 }}
                    className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-400 to-berry-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-romantic ring-1 ring-white/40"
                  >
                    <span>Open Happy Birthday, {COUNTDOWN_CONFIG.recipientName}!</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </motion.a>
                ) : (
                  <div className="mt-6 flex flex-col items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/75 px-6 py-2.5 text-xs font-semibold text-berry-700/70 shadow-soft ring-1 ring-berry-500/15">
                      <Lock className="h-3.5 w-3.5 text-berry-400" />
                      Unlocks on {COUNTDOWN_CONFIG.targetDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        birthdayAudio.playClick();
                        setStep(2);
                      }}
                      className="text-xs font-semibold text-berry-600 underline-offset-4 hover:underline"
                    >
                      Back to live countdown
                    </button>
                  </div>
                )}
              </motion.section>
            )}
          </AnimatePresence>

          {/* 4-step progress indicator */}
          <nav
            aria-label="Countdown progress"
            className="pointer-events-none fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5"
          >
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === step
                    ? "w-5 bg-berry-500"
                    : idx < step
                    ? "w-1.5 bg-berry-400/70"
                    : "w-1.5 bg-berry-300/50"
                }`}
              />
            ))}
          </nav>
        </div>

        <AudioToggle />
      </main>
    </SmoothScrollProvider>
  );
}

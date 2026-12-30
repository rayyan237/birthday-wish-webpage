"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { ThreeBackground } from "./ThreeBackground";
import { LoadingScreen } from "./LoadingScreen";
import { AudioToggle } from "./AudioToggle";
import { HeroScene } from "./scenes/HeroScene";
import { BalloonsScene } from "./scenes/BalloonsScene";
import { CandleScene } from "./scenes/CandleScene";
import { BouquetScene } from "./scenes/BouquetScene";
import { EnvelopeScene } from "./scenes/EnvelopeScene";
import { GiftScene } from "./scenes/GiftScene";
import { FinalScene } from "./scenes/FinalScene";

type SceneStep = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const TOTAL_STEPS = 7;

export function BirthdayExperience() {
  const [loaded, setLoaded] = useState(false);
  const [step, setStep] = useState<SceneStep>(0);
  const [isDimmed, setIsDimmed] = useState(false);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleDimChange = useCallback((dimmed: boolean) => {
    setIsDimmed(dimmed);
  }, []);

  const next = useCallback(() => {
    setStep((prev) => (prev < TOTAL_STEPS - 1 ? ((prev + 1) as SceneStep) : prev));
  }, []);

  const replay = useCallback(() => {
    setIsDimmed(false);
    setStep(0);
  }, []);

  return (
    <SmoothScrollProvider>
      <main className="relative min-h-[100svh] w-full overflow-x-hidden">
        {/* Lightweight Three.js floating hearts & golden sparkles background */}
        <ThreeBackground isDimmed={isDimmed} festive={step === 5 || step === 6} />

        {/* Asset preloading screen */}
        {!loaded && <LoadingScreen onComplete={handleLoaded} />}

        {/* Main animated experience */}
        {loaded && (
          <div className="relative z-20 min-h-[100svh] w-full">
            <AnimatePresence mode="wait">
              {step === 0 && <HeroScene key="hero" onNext={next} />}
              {step === 1 && <BalloonsScene key="balloons" onNext={next} />}
              {step === 2 && (
                <CandleScene key="candle" onNext={next} onDimChange={handleDimChange} />
              )}
              {step === 3 && <BouquetScene key="bouquet" onNext={next} />}
              {step === 4 && <EnvelopeScene key="envelope" onNext={next} />}
              {step === 5 && <GiftScene key="gift" onNext={next} />}
              {step === 6 && <FinalScene key="final" onReplay={replay} />}
            </AnimatePresence>

            {/* Subtle scene progress dots */}
            <nav
              aria-label="Birthday story progress"
              className="pointer-events-none fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5"
            >
              {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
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
        )}

        {/* Music box audio toggle */}
        <AudioToggle />
      </main>
    </SmoothScrollProvider>
  );
}

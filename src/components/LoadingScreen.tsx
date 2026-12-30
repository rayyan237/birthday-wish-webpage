"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { PRELOAD_IMAGES, BIRTHDAY_CONFIG } from "@/config/birthday";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(8);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const total = PRELOAD_IMAGES.length + 1; // +1 for fonts
    let loaded = 0;

    const bump = () => {
      loaded += 1;
      if (cancelled) return;
      const pct = Math.min(100, Math.round((loaded / total) * 100));
      setProgress((prev) => Math.max(prev, pct));
    };

    const imagePromises = PRELOAD_IMAGES.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => {
            bump();
            resolve();
          };
          img.onerror = () => {
            bump();
            resolve();
          };
          img.src = src;
        })
    );

    const fontPromise =
      typeof document !== "undefined" && document.fonts
        ? document.fonts.ready.then(() => bump()).catch(() => bump())
        : Promise.resolve().then(() => bump());

    // Minimum graceful display time so transition never flickers
    const minDelay = new Promise<void>((resolve) => setTimeout(resolve, 950));

    Promise.all([...imagePromises, fontPromise, minDelay]).then(() => {
      if (cancelled) return;
      setProgress(100);
      setTimeout(() => {
        if (cancelled) return;
        setIsDone(true);
        setTimeout(() => {
          if (!cancelled) onComplete();
        }, 550);
      }, 260);
    });

    return () => {
      cancelled = true;
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
          style={{
            background: "linear-gradient(180deg, #fff9fa 0%, #fceef2 55%, #f6d5e0 100%)",
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.14, 1] }}
            transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
            className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/80 shadow-romantic ring-1 ring-berry-500/15"
          >
            <Heart className="h-8 w-8 fill-berry-500 text-berry-500" />
          </motion.div>

          <h2 className="font-script text-3xl sm:text-4xl text-berry-700 text-center">
            Preparing your surprise, {BIRTHDAY_CONFIG.recipientName}...
          </h2>

          <p className="mt-2 text-sm text-berry-800/70 tracking-wide">
            Wrapping up something special with love
          </p>

          <div className="mt-7 w-64 sm:w-72 overflow-hidden rounded-full bg-white/75 p-1 shadow-soft ring-1 ring-berry-500/10">
            <motion.div
              className="h-2.5 rounded-full bg-gradient-to-r from-berry-400 via-berry-500 to-rose-400"
              initial={{ width: "8%" }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>

          <span className="mt-2.5 text-xs font-semibold tabular-nums text-berry-600/80">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

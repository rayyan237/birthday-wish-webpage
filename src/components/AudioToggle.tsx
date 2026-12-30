"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { birthdayAudio } from "@/lib/audio";

export function AudioToggle() {
  const [playing, setPlaying] = useState(false);

  const handleToggle = () => {
    const nowPlaying = birthdayAudio.toggleMusic();
    setPlaying(nowPlaying);
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      aria-label={playing ? "Mute birthday music" : "Play birthday music"}
      title={playing ? "Mute birthday music" : "Play birthday music"}
      className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-berry-600 shadow-soft backdrop-blur-md ring-1 ring-berry-500/15 transition-colors hover:bg-white"
    >
      {playing ? (
        <Volume2 className="h-5 w-5" />
      ) : (
        <VolumeX className="h-5 w-5 opacity-75" />
      )}
    </motion.button>
  );
}

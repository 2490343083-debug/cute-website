"use client";

import React from "react";
import { motion } from "framer-motion";

interface ConfettiProps {
  active: boolean;
}

export const Confetti: React.FC<ConfettiProps> = ({ active }) => {
  if (!active) return null;

  const confetti = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2 + Math.random() * 1,
    emoji: ["🎉", "✨", "💕", "🎀", "⭐"][Math.floor(Math.random() * 5)],
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {confetti.map((item) => (
        <motion.div
          key={item.id}
          initial={{ x: `${item.x}%`, y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: window.innerHeight + 20,
            opacity: 0,
            rotate: Math.random() * 360,
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            ease: "easeIn",
          }}
          className="text-2xl"
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
};

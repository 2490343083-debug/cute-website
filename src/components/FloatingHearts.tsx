"use client";

import React from "react";
import { motion } from "framer-motion";

interface FloatingHeartsProps {
  count?: number;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({
  count = 5,
}) => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight,
            opacity: 1,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: -100,
            opacity: 0,
            rotate: Math.random() * 360 + 360,
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            ease: "easeOut",
            delay: i * 0.2,
          }}
          className="text-2xl"
        >
          💕
        </motion.div>
      ))}
    </div>
  );
};

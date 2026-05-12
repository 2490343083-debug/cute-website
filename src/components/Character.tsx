"use client";

import React from "react";
import { motion } from "framer-motion";

interface CharacterProps {
  emoji: string;
  expression?: "happy" | "sad" | "excited" | "surprised";
  size?: "sm" | "md" | "lg";
  animate?: boolean;
}

export const Character: React.FC<CharacterProps> = ({
  emoji,
  expression = "happy",
  size = "lg",
  animate = true,
}) => {
  const sizeMap = {
    sm: "text-5xl",
    md: "text-6xl",
    lg: "text-8xl",
  };

  const animationVariants = {
    happy: {
      y: [0, -10, 0],
      rotate: [0, 2, -2, 0],
    },
    sad: {
      y: [0, 5, 0],
      rotate: [0, -2, 2, 0],
    },
    excited: {
      y: [0, -15, -5, -15, 0],
      rotate: [0, 5, -5, 5, 0],
      scale: [1, 1.1, 1, 1.1, 1],
    },
    surprised: {
      scale: [1, 1.15, 1],
      rotate: [0, 0, 0],
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", damping: 12 }}
      className={`${sizeMap[size]} flex items-center justify-center drop-shadow-2xl`}
    >
      <motion.div
        animate={animate ? animationVariants[expression] : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {emoji}
      </motion.div>
    </motion.div>
  );
};

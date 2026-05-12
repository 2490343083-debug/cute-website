"use client";

import React from "react";
import { motion } from "framer-motion";

interface MemoryCardProps {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export const MemoryCard: React.FC<MemoryCardProps> = ({
  id,
  emoji,
  isFlipped,
  isMatched,
  onClick,
}) => {
  return (
    <motion.button
      whileHover={isMatched ? {} : { scale: 1.05 }}
      whileTap={isMatched ? {} : { scale: 0.95 }}
      onClick={onClick}
      disabled={isMatched || isFlipped}
      className="relative w-20 h-20 rounded-xl bg-gradient-to-b from-pink-200 to-pink-100 border-2 border-pink-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all"
    >
      <motion.div
        initial={{ rotateY: 0 }}
        animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ perspective: 1000 }}
        className="w-full h-full flex items-center justify-center"
      >
        <div
          className={`absolute w-full h-full flex items-center justify-center text-4xl ${
            isFlipped || isMatched ? "opacity-100" : "opacity-0"
          }`}
        >
          {emoji}
        </div>
        <div
          className={`absolute w-full h-full flex items-center justify-center text-3xl font-bold text-pink-400 ${
            isFlipped || isMatched ? "opacity-0" : "opacity-100"
          }`}
        >
          ?
        </div>
      </motion.div>
    </motion.button>
  );
};

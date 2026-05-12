"use client";

import React from "react";
import { motion } from "framer-motion";

interface CardWindowProps {
  children: React.ReactNode;
  onClose?: () => void;
}

export const CardWindow: React.FC<CardWindowProps> = ({
  children,
  onClose,
}) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: "spring", damping: 15, stiffness: 100 }}
      className="relative w-full max-w-md mx-auto rounded-3xl bg-gradient-to-b from-white via-blue-50 to-pink-50 border-2 border-pink-300 shadow-2xl overflow-hidden"
    >
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-pink-200 via-pink-100 to-lavender-100 px-6 py-4 flex justify-between items-center border-b-2 border-pink-300">
        <div className="flex gap-2 text-xl">
          <span>💕</span>
          <span>💖</span>
          <span>💗</span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-2xl text-pink-600 hover:scale-110 transition-transform cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {/* Content Area */}
      <div className="p-8">{children}</div>
    </motion.div>
  );
};

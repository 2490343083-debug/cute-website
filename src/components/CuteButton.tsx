"use client";

import React from "react";
import { motion } from "framer-motion";

interface CuteButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export const CuteButton: React.FC<CuteButtonProps> = ({
  children,
  onClick,
  className = "",
  disabled = false,
}) => {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`px-8 py-3 rounded-full font-display font-600 text-white bg-gradient-to-r from-coral-pink to-pink-400 hover:from-pink-400 hover:to-coral-pink transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </motion.button>
  );
};

"use client";

import React from "react";
import { CardWindow } from "../CardWindow";
import { Character } from "../Character";
import { CuteButton } from "../CuteButton";
import { useGameStore } from "@/store/gameStore";
import { motion } from "framer-motion";

export const IntroScreen: React.FC = () => {
  const setScreen = useGameStore((state) => state.setScreen);

  return (
    <CardWindow>
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <Character emoji="🐱" expression="happy" size="lg" />
        </motion.div>

        <div className="text-center space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-3xl font-display font-bold text-pink-600"
          >
            Hello Hannie 💕
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-lg text-gray-700 font-rounded"
          >
            I made something special for you...
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="text-gray-600 font-rounded"
          >
            Please don't forget to eat, yeah? 🍙
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1 }}
        >
          <CuteButton onClick={() => setScreen("story")}>okayy 💕</CuteButton>
        </motion.div>
      </div>
    </CardWindow>
  );
};

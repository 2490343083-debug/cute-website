"use client";

import React from "react";
import { CardWindow } from "../CardWindow";
import { Character } from "../Character";
import { CuteButton } from "../CuteButton";
import { useGameStore } from "@/store/gameStore";
import { motion } from "framer-motion";

export const StoryScreen: React.FC = () => {
  const setScreen = useGameStore((state) => state.setScreen);

  return (
    <CardWindow>
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <Character emoji="🐱" expression="happy" size="lg" />
        </motion.div>

        <div className="text-center space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-display font-bold text-pink-600"
          >
            Matching Games
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-lg text-gray-700 font-rounded leading-relaxed"
          >
            Main game dulu yuk kamu harus mencocokkan kartu-kartu yang sama.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-sm text-pink-500 font-display font-semibold mt-2"
          >
            Nanti ada hal spesial yang menunggu kamu di akhir permainan 💕
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3 }}
        >
          <CuteButton onClick={() => setScreen("game")}>
            Let's Play! 🎯
          </CuteButton>
        </motion.div>
      </div>
    </CardWindow>
  );
};

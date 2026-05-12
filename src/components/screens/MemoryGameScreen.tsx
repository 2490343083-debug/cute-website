"use client";

import React, { useState, useEffect } from "react";
import { CardWindow } from "../CardWindow";
import { Character } from "../Character";
import { MemoryCard } from "../MemoryCard";
import { useGameStore } from "@/store/gameStore";
import { motion, AnimatePresence } from "framer-motion";

const CARD_EMOJIS = [
  "💕",
  "💕",
  "🌸",
  "🌸",
  "✨",
  "✨",
  "🎀",
  "🎀",
  "💖",
  "💖",
  "🌹",
  "🌹",
];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MemoryGameScreen: React.FC = () => {
  const setScreen = useGameStore((state) => state.setScreen);
  const completeGame = useGameStore((state) => state.completeGame);
  const addMatch = useGameStore((state) => state.addMatch);
  const addMove = useGameStore((state) => state.addMove);

  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    // Initialize cards with shuffled emojis
    const shuffled = [...CARD_EMOJIS].sort(() => Math.random() - 0.5);
    setCards(
      shuffled.map((emoji, idx) => ({
        id: idx,
        emoji,
        isFlipped: false,
        isMatched: false,
      })),
    );
  }, []);

  const handleCardClick = (id: number) => {
    if (flipped.includes(id) || matched.includes(id) || flipped.length === 2) {
      return;
    }

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);
    addMove();
    setMoves((prev) => prev + 1);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const firstCard = cards[first];
      const secondCard = cards[second];

      if (firstCard.emoji === secondCard.emoji) {
        setMatched([...matched, first, second]);
        addMatch();
        setFeedback("✨ Perfect match!");

        if (matched.length + 2 === cards.length) {
          setTimeout(() => {
            completeGame();
            setScreen("reward");
          }, 1500);
        }
      } else {
        setFeedback("Oops, try again! 💫");
      }

      setTimeout(() => {
        setFlipped([]);
        setFeedback(null);
      }, 1000);
    }
  };

  return (
    <CardWindow>
      <div className="flex flex-col items-center gap-6">
        {/* Character */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <Character emoji="🐱" expression="happy" size="md" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-display font-bold text-pink-600 mb-2">
            Memory Match Game 💕
          </h2>
          <p className="text-sm text-gray-600 font-rounded">
            Find all the matching pairs!
          </p>
        </motion.div>

        {/* Stats */}
        <div className="flex gap-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-sm text-gray-500 font-rounded">Moves</p>
            <p className="text-2xl font-display font-bold text-pink-600">
              {moves}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-sm text-gray-500 font-rounded">Matched</p>
            <p className="text-2xl font-display font-bold text-pink-600">
              {matched.length / 2} / 6
            </p>
          </motion.div>
        </div>

        {/* Game Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-4 gap-3 p-4 bg-gradient-to-b from-pink-50 to-lavender-50 rounded-2xl border-2 border-pink-200"
        >
          {cards.map((card) => (
            <MemoryCard
              key={card.id}
              id={card.id}
              emoji={card.emoji}
              isFlipped={flipped.includes(card.id)}
              isMatched={matched.includes(card.id)}
              onClick={() => handleCardClick(card.id)}
            />
          ))}
        </motion.div>

        {/* Feedback */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-lg font-display text-pink-600"
            >
              {feedback}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Bar */}
        <motion.div
          className="w-full bg-pink-200 rounded-full h-2 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-coral-pink to-pink-400"
            initial={{ width: 0 }}
            animate={{ width: `${(matched.length / cards.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
    </CardWindow>
  );
};

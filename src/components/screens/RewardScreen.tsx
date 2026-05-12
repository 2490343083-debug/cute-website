"use client";

import React, { useState } from "react";
import { CardWindow } from "../CardWindow";
import { Character } from "../Character";
import { CuteButton } from "../CuteButton";
import { FloatingHearts } from "../FloatingHearts";
import { Confetti } from "../Confetti";
import { useGameStore } from "@/store/gameStore";
import { motion, AnimatePresence } from "framer-motion";

interface PhotoMemory {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
  wish: string;
}

// 🎁 ADD YOUR PHOTOS HERE - Infinity expandable array!
// Just add new objects with imageUrl, title, description, and wish
// Example: Use any image URL (Unsplash, local, etc.)
const PHOTO_MEMORIES: PhotoMemory[] = [
  {
    id: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=400&fit=crop",
    title: "Our First Date",
    description:
      "The day everything started. I remember your smile perfectly 💕",
    wish: "May we have countless more moments like this one together",
  },
  {
    id: 2,
    imageUrl:
      "https://i.pinimg.com/webp/1200x/c7/d6/24/c7d624a0744f2928bf5f60aaf1d975da.webp",
    title: "Cute Moments Together",
    description: "The little things matter the most when I'm with you 🌸",
    wish: "May we cherish every small moment forever",
  },
  {
    id: 3,
    imageUrl:
      "https://i.pinimg.com/736x/20/bc/96/20bc96fb498b0737b67f937ba3b24ca0.jpg",
    title: "Happy Memories",
    description: "Your laughter is my favorite sound ✨",
    wish: "May your happiness never fade, ever",
  },
  {
    id: 4,
    imageUrl:
      "https://i.pinimg.com/736x/a2/c0/e2/a2c0e2f2e8899354a76d3752a1813ca8.jpg",
    title: "Adventures with You",
    description: "Exploring the world is more fun with you by my side 🎀",
    wish: "May we discover endless adventures together",
  },
  {
    id: 5,
    imageUrl:
      "https://i.pinimg.com/736x/20/bc/96/20bc96fb498b0737b67f937ba3b24ca0.jpg",
    title: "Adventures with You",
    description: "Exploring the world is more fun with you by my side 🎀",
    wish: "May we discover endless adventures together",
  },
  {
    id: 6,
    imageUrl:
      "https://i.pinimg.com/736x/20/bc/96/20bc96fb498b0737b67f937ba3b24ca0.jpg",
    title: "Adventures with You",
    description: "Exploring the world is more fun with you by my side 🎀",
    wish: "May we discover endless adventures together",
  },
];

export const RewardScreen: React.FC = () => {
  const resetGame = useGameStore((state) => state.resetGame);
  const [showConfetti, setShowConfetti] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMemory | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const SPECIAL_MESSAGES = [
    "Thank you for being the most amazing person in my life 💕",
    "Your smile brightens every single day of mine ✨",
    "I love you more than words could ever express 🌹",
    "You make everything better just by being there 💖",
    "Forever grateful for your love and kindness 🌸",
  ];

  return (
    <CardWindow>
      <Confetti active={showConfetti} />
      <FloatingHearts count={12} />

      <div className="flex flex-col items-center gap-8 max-h-[80vh] overflow-y-auto">
        {/* Celebration */}
        <motion.div
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring", damping: 8 }}
        >
          <Character emoji="🐱" expression="excited" size="lg" />
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-display font-bold text-pink-600 mb-2">
            Happy Birthday! 🎉
          </h1>
          <p className="text-lg text-gray-600 font-rounded">
            You won! Here's your special gift 🎁
          </p>
        </motion.div>

        {/* Special Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="w-full bg-gradient-to-r from-pink-100 via-lavender-100 to-blue-100 rounded-2xl p-6 border-2 border-pink-300"
        >
          <h2 className="text-xl font-display font-bold text-pink-600 mb-4 text-center">
            💌 Special Messages for You
          </h2>
          <div className="space-y-3">
            {SPECIAL_MESSAGES.map((message, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
                className="bg-white rounded-xl p-3 border-l-4 border-coral-pink shadow-sm"
              >
                <p className="text-sm text-gray-700 font-rounded italic">
                  "{message}"
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Personal Wishes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="w-full bg-gradient-to-b from-cream-white to-blush rounded-2xl p-6 border-2 border-pink-300"
        >
          <h2 className="text-xl font-display font-bold text-pink-600 mb-4 text-center">
            🌟 My Wishes for You
          </h2>
          <div className="space-y-2 text-center text-gray-700 font-rounded">
            <p>✨ May your day be filled with joy and laughter</p>
            <p>💕 May your year be full of beautiful moments</p>
            <p>🌸 May you always chase your dreams fearlessly</p>
            <p>🎀 May you know how special and loved you are</p>
            <p>💫 May every day bring you closer to your happiness</p>
          </div>
        </motion.div>

        {/* Photo Memories Gallery - Horizontal Scrolling with Pink Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="w-full"
        >
          <h2 className="text-xl font-display font-bold text-pink-600 mb-6 text-center">
            📸 Our Beautiful Memories
          </h2>

          {/* Photo Horizontal Scroll Container */}
          <div
            className="overflow-x-auto pb-4 px-2"
            style={{
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {/* Custom Pink Scrollbar Styling */}
            <style>{`
              .memory-scroll::-webkit-scrollbar {
                height: 8px;
              }
              .memory-scroll::-webkit-scrollbar-track {
                background: #f5f5f5;
                border-radius: 10px;
              }
              .memory-scroll::-webkit-scrollbar-thumb {
                background: #FF8FA3;
                border-radius: 10px;
                border: 2px solid #f5f5f5;
              }
              .memory-scroll::-webkit-scrollbar-thumb:hover {
                background: #FF6B9D;
              }
            `}</style>

            <div className="memory-scroll flex gap-4 min-w-min">
              {PHOTO_MEMORIES.map((photo, idx) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 20, rotate: -5 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 1.5 + idx * 0.1 }}
                  onClick={() => {
                    setSelectedPhoto(photo);
                    setIsFullScreen(false);
                  }}
                  className="cursor-pointer flex-shrink-0"
                >
                  {/* Polaroid Style Card - Like a Printed Photo */}
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      rotate: 2,
                      boxShadow: "0 20px 30px rgba(0,0,0,0.3)",
                    }}
                    whileTap={{ scale: 0.98, rotate: 0 }}
                    className="bg-white rounded-sm shadow-lg transform transition-all duration-300 overflow-hidden w-56"
                    style={{
                      boxShadow: "4px 4px 15px rgba(0,0,0,0.12)",
                    }}
                  >
                    {/* Image Container - 2x Bigger */}
                    <div className="relative h-64 overflow-hidden bg-gray-200">
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    {/* Polaroid White Border - Photo Label */}
                    <div className="bg-white px-4 py-3 border-t border-gray-100">
                      <p className="text-sm font-display font-bold text-pink-600 text-center line-clamp-2">
                        {photo.title}
                      </p>
                      <p className="text-xs text-gray-500 text-center mt-1">
                        💕 Click to view
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-500 text-center mt-4 font-rounded">
            Scroll horizontally to see all memories 💕
          </p>
        </motion.div>

        {/* Full View Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedPhoto(null);
                setIsFullScreen(false);
              }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className={`bg-white rounded-2xl shadow-2xl p-0 overflow-hidden transition-all ${
                  isFullScreen ? "w-11/12 h-5/6" : "w-full sm:w-11/12 md:max-w-2xl lg:max-w-4xl"
                }`}
              >
                {/* Header with Close and Fullscreen Toggle */}
                <div className="flex items-center justify-between p-4 bg-linear-to-r from-pink-100 to-lavender-100 border-b border-pink-200">
                  <h3 className="text-xl font-display font-bold text-pink-600 flex-1">
                    {selectedPhoto.title}
                  </h3>
                  <div className="flex gap-3">
                    {!isFullScreen && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsFullScreen(true);
                        }}
                        className="text-gray-500 hover:text-pink-600 text-2xl transition-colors"
                        title="Full Screen View"
                      >
                        ⛶
                      </button>
                    )}
                    {isFullScreen && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsFullScreen(false);
                        }}
                        className="text-gray-500 hover:text-pink-600 text-2xl transition-colors"
                        title="Normal View"
                      >
                        ⛶
                      </button>
                    )}
                    {/* X Slider Close Button with Pink Color */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setSelectedPhoto(null);
                        setIsFullScreen(false);
                      }}
                      className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-pink-100 transition-all group"
                      title="Close"
                    >
                      <svg
                        className="w-5 h-5 text-pink-500 group-hover:text-pink-600 transition-colors"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </motion.button>
                  </div>
                </div>

                {/* Content Wrapper */}
                <div
                  className={`overflow-y-auto ${isFullScreen ? "h-full" : ""}`}
                >
                  {/* Image - Responsive with object-contain to show full image */}
                  <div
                    className={`relative bg-gray-200 flex items-center justify-center ${
                      isFullScreen ? "h-96" : "h-auto min-h-80"
                    }`}
                  >
                    <img
                      src={selectedPhoto.imageUrl}
                      alt={selectedPhoto.title}
                      className="w-full h-auto object-contain max-h-96"
                    />
                  </div>

                  {/* Content - Description and Wishes */}
                  <div className="p-8 bg-linear-to-b from-white to-pink-50">
                    {/* Description */}
                    <div className="mb-6">
                      <p className="text-gray-700 font-rounded leading-relaxed text-justify">
                        {selectedPhoto.description}
                      </p>
                    </div>

                    {/* Wish Box */}
                    <div className="bg-linear-to-r from-pink-100 to-lavender-100 rounded-xl p-4 border-l-4 border-coral-pink mb-4">
                      <p className="text-sm font-rounded text-gray-700">
                        <span className="font-bold">✨ My Wish for You:</span>
                      </p>
                      <p className="text-sm font-rounded text-gray-700 italic mt-2">
                        "{selectedPhoto.wish}"
                      </p>
                    </div>

                    {/* Close Button */}
                    {!isFullScreen && (
                      <button
                        onClick={() => {
                          setSelectedPhoto(null);
                          setIsFullScreen(false);
                        }}
                        className="w-full px-4 py-2 bg-linear-to-r from-coral-pink to-pink-400 text-white rounded-lg font-rounded font-semibold hover:from-pink-400 hover:to-coral-pink transition-all"
                      >
                        Close
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="text-center"
        >
          <p className="text-lg font-display font-bold text-pink-600 mb-2">
            With all my love 💕
          </p>
          <p className="text-sm text-gray-600 font-rounded">
            Forever grateful for you 🌹
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8 }}
          className="flex gap-3 pb-4"
        >
          <CuteButton onClick={() => setShowConfetti(true)}>
            Celebrate Again! 🎊
          </CuteButton>
          <CuteButton
            onClick={resetGame}
            className="bg-gradient-to-r from-lavender to-baby-blue"
          >
            Play Again 🔄
          </CuteButton>
        </motion.div>
      </div>
    </CardWindow>
  );
};

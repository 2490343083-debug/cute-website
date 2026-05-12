"use client";

import { useGameStore } from "@/store/gameStore";
import { IntroScreen } from "@/components/screens/IntroScreen";
import { StoryScreen } from "@/components/screens/StoryScreen";
import { MemoryGameScreen } from "@/components/screens/MemoryGameScreen";
import { RewardScreen } from "@/components/screens/RewardScreen";
import { AnimatePresence } from "framer-motion";
import { DndContext } from "@dnd-kit/core";

export default function Home() {
  const currentScreen = useGameStore((state) => state.currentScreen);

  const renderScreen = () => {
    switch (currentScreen) {
      case "intro":
        return <IntroScreen />;
      case "story":
        return <StoryScreen />;
      case "game":
        return <MemoryGameScreen />;
      case "reward":
        return <RewardScreen />;
      default:
        return <IntroScreen />;
    }
  };

  return (
    <DndContext>
      <main className="flex-1 flex items-center justify-center py-8 px-4 min-h-screen">
        <AnimatePresence mode="wait">{renderScreen()}</AnimatePresence>
      </main>
    </DndContext>
  );
}

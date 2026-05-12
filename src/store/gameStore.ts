import { create } from "zustand";

export type Screen = "intro" | "story" | "game" | "reward";

interface GameStore {
  currentScreen: Screen;
  gameProgress: {
    matchedPairs: number;
    moves: number;
    gameCompleted: boolean;
  };
  setScreen: (screen: Screen) => void;
  resetGame: () => void;
  addMatch: () => void;
  addMove: () => void;
  completeGame: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
  currentScreen: "intro",
  gameProgress: {
    matchedPairs: 0,
    moves: 0,
    gameCompleted: false,
  },
  setScreen: (screen) => set({ currentScreen: screen }),
  resetGame: () =>
    set({
      currentScreen: "intro",
      gameProgress: {
        matchedPairs: 0,
        moves: 0,
        gameCompleted: false,
      },
    }),
  addMatch: () =>
    set((state) => ({
      gameProgress: {
        ...state.gameProgress,
        matchedPairs: state.gameProgress.matchedPairs + 1,
      },
    })),
  addMove: () =>
    set((state) => ({
      gameProgress: {
        ...state.gameProgress,
        moves: state.gameProgress.moves + 1,
      },
    })),
  completeGame: () =>
    set((state) => ({
      gameProgress: {
        ...state.gameProgress,
        gameCompleted: true,
      },
    })),
}));

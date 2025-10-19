import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { achievementsData, Achievement } from '../data/achievements';

interface GameState {
  score: number;
  completedMissions: number[];
  unlockedAchievements: Achievement[];
}

interface GameContextType extends GameState {
  addScore: (points: number) => void;
  completeMission: (missionId: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const SAVE_GAME_KEY = 'petualangPancasilaSave';

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    try {
      const savedGame = localStorage.getItem(SAVE_GAME_KEY);
      if (savedGame) {
        // Here you could add validation logic if the save format changes
        return JSON.parse(savedGame);
      }
    } catch (error) {
      console.error("Failed to load saved game from localStorage:", error);
    }
    // Return default state if nothing is saved or loading fails
    return {
      score: 0,
      completedMissions: [],
      unlockedAchievements: [],
    };
  });

  // Effect to save state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_GAME_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save game to localStorage:", error);
    }
  }, [state]);

  const addScore = (points: number) => {
    setState(prevState => ({ ...prevState, score: prevState.score + points }));
  };

  const completeMission = (missionId: number) => {
    setState(prevState => {
      // Avoid adding duplicates and re-awarding points/achievements
      if (prevState.completedMissions.includes(missionId)) {
        return prevState;
      }

      const newCompletedMissions = [...prevState.completedMissions, missionId];
      const newAchievement = achievementsData.find(ach => ach.missionId === missionId);
      
      const newUnlockedAchievements = newAchievement && !prevState.unlockedAchievements.some(ua => ua.id === newAchievement.id)
        ? [...prevState.unlockedAchievements, newAchievement]
        : prevState.unlockedAchievements;

      return {
        ...prevState,
        completedMissions: newCompletedMissions,
        unlockedAchievements: newUnlockedAchievements,
      };
    });
  };

  return (
    <GameContext.Provider value={{ ...state, addScore, completeMission }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

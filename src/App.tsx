import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import MainMenu from './pages/MainMenu';
import LevelSelection from './pages/LevelSelection';
import MissionPage from './pages/MissionPage';
import CreditsPage from './pages/CreditsPage';
import { GameProvider } from './context/GameContext';

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<MainMenu />} />
          <Route path="/levels" element={<LevelSelection />} />
          <Route path="/mission/:missionId" element={<MissionPage />} />
          <Route path="/credits" element={<CreditsPage />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;

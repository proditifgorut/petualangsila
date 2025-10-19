import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { levelsData } from '../data/levels';
import MissionSidebar from '../components/game/MissionSidebar';
import MissionGameplay from '../components/game/MissionGameplay';

const MissionPage: React.FC = () => {
  const { missionId } = useParams<{ missionId: string }>();
  
  const level = levelsData.find(l => l.id.toString() === missionId);

  if (!level) {
    return <Navigate to="/levels" replace />;
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-cream text-brand-dark overflow-hidden">
      <MissionSidebar level={level} />
      <MissionGameplay level={level} />
    </div>
  );
};

export default MissionPage;

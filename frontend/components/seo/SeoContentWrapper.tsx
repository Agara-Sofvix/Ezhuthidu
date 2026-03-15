import React from 'react';
import SeoHome from './SeoHome';
import SeoPractice from './SeoPractice';
import SeoTest from './SeoTest';
import SeoTournament from './SeoTournament';
import SeoLeaderboard from './SeoLeaderboard';
import SeoKeyboard from './SeoKeyboard';

interface SeoContentWrapperProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const SeoContentWrapper: React.FC<SeoContentWrapperProps> = ({ currentView, onNavigate }) => {
  switch (currentView) {
    case 'Home':
      return <SeoHome onNavigate={onNavigate} />;
    case 'Practice':
      return <SeoPractice onNavigate={onNavigate} />;
    case 'Test':
      return <SeoTest onNavigate={onNavigate} />;
    case 'TournamentArena':
    case 'TournamentStart':
    case 'TournamentResult':
      return <SeoTournament onNavigate={onNavigate} />;
    case 'Leaderboard':
      return <SeoLeaderboard onNavigate={onNavigate} />;
    case 'Keyboard Layout':
      return <SeoKeyboard onNavigate={onNavigate} />;
    default:
      return null;
  }
};

export default SeoContentWrapper;


import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { Player, Match, Training, MatchStat, Announcement } from '../types';
import { PLAYERS, MATCHES, TRAININGS, ANNOUNCEMENTS } from '../constants';

// Helper function to get data from localStorage
function getInitialState<T>(key: string, fallback: T): T {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
    } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
        return fallback;
    }
}


interface DataContextType {
  players: Player[];
  matches: Match[];
  trainings: Training[];
  announcements: Announcement[];
  addPlayer: (player: Omit<Player, 'id'>) => void;
  updatePlayer: (player: Player) => void;
  deletePlayer: (playerId: string) => void;
  addMatch: (match: Omit<Match, 'id'>) => void;
  updateMatch: (match: Match) => void;
  deleteMatch: (matchId: string) => void;
  addTraining: (training: Omit<Training, 'id' | 'attendance'>) => void;
  deleteTraining: (trainingId: string) => void;
  updateTrainingAttendance: (trainingId: string, playerId: string, present: boolean) => void;
  getPlayerById: (id: string) => Player | undefined;
  sendAnnouncement: (message: string) => void;
  markAnnouncementsAsRead: (userId: string) => void;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [players, setPlayers] = useState<Player[]>(() => getInitialState('players', PLAYERS));
  const [matches, setMatches] = useState<Match[]>(() => getInitialState('matches', MATCHES));
  const [trainings, setTrainings] = useState<Training[]>(() => getInitialState('trainings', TRAININGS));
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => getInitialState('announcements', ANNOUNCEMENTS));

  // Use useEffect to save state to localStorage whenever it changes
  useEffect(() => {
    window.localStorage.setItem('players', JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    window.localStorage.setItem('matches', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    window.localStorage.setItem('trainings', JSON.stringify(trainings));
  }, [trainings]);
  
  useEffect(() => {
    window.localStorage.setItem('announcements', JSON.stringify(announcements));
  }, [announcements]);


  // Player Functions
  const addPlayer = (player: Omit<Player, 'id'>) => {
    setPlayers(prev => [...prev, { ...player, id: Date.now().toString() }]);
  };

  const updatePlayer = (updatedPlayer: Player) => {
    setPlayers(prev => prev.map(p => (p.id === updatedPlayer.id ? updatedPlayer : p)));
  };

  const deletePlayer = (playerId: string) => {
    setPlayers(prev => prev.filter(p => p.id !== playerId));
    // Also remove player from attendance lists
    setTrainings(prev => prev.map(t => ({
      ...t,
      attendance: t.attendance.filter(a => a.playerId !== playerId)
    })));
    // Also remove player stats from matches
    setMatches(prev => prev.map(m => ({
        ...m,
        stats: m.stats.filter(s => s.playerId !== playerId)
    })))
  };

  const getPlayerById = (id: string) => players.find(p => p.id === id);

  // Match Functions
  const addMatch = (match: Omit<Match, 'id'>) => {
    setMatches(prev => [...prev, { ...match, id: Date.now().toString() }]);
  };

  const updateMatch = (updatedMatch: Match) => {
    setMatches(prev => prev.map(m => (m.id === updatedMatch.id ? updatedMatch : m)));
  };

  const deleteMatch = (matchId: string) => {
    setMatches(prev => prev.filter(m => m.id !== matchId));
  };
  
  // Training Functions
  const addTraining = (training: Omit<Training, 'id' | 'attendance'>) => {
    const newTraining: Training = {
      ...training,
      id: Date.now().toString(),
      attendance: players.map(p => ({ playerId: p.id, present: true }))
    };
    setTrainings(prev => [newTraining, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const deleteTraining = (trainingId: string) => {
    setTrainings(prev => prev.filter(t => t.id !== trainingId));
  };

  const updateTrainingAttendance = (trainingId: string, playerId: string, present: boolean) => {
    setTrainings(prev => prev.map(t => {
      if (t.id === trainingId) {
        return {
          ...t,
          attendance: t.attendance.map(a => a.playerId === playerId ? { ...a, present } : a)
        };
      }
      return t;
    }));
  };

  // Announcement Functions
  const sendAnnouncement = (message: string) => {
    const newAnnouncement: Announcement = {
        id: Date.now().toString(),
        message,
        timestamp: new Date().toISOString(),
        readBy: [],
    };
    setAnnouncements(prev => [newAnnouncement, ...prev]);
  };

  const markAnnouncementsAsRead = (userId: string) => {
      setAnnouncements(prev => prev.map(announcement => {
          if (!announcement.readBy.includes(userId)) {
              return { ...announcement, readBy: [...announcement.readBy, userId] };
          }
          return announcement;
      }));
  };


  const value = {
    players,
    matches,
    trainings,
    announcements,
    addPlayer,
    updatePlayer,
    deletePlayer,
    addMatch,
    updateMatch,
    deleteMatch,
    addTraining,
    deleteTraining,
    updateTrainingAttendance,
    getPlayerById,
    sendAnnouncement,
    markAnnouncementsAsRead,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

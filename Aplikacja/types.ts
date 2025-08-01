export enum Role {
  COACH = 'COACH',
  PARENT = 'PARENT',
}

export interface User {
  id: string;
  name: string;
  role: Role;
  playerId?: string; // For parents, links to their child
}

export interface Player {
  id: string;
  firstName: string;
  lastName: string;
  position: 'Bramkarz' | 'Obrońca' | 'Pomocnik' | 'Napastnik';
  shirtNumber: number;
  birthDate: string; // YYYY-MM-DD
  parentContact: string; // phone number
  parentCode: string; // for parent login
}

export interface Training {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  attendance: { playerId: string; present: boolean; reason?: string }[];
}

export interface Match {
  id:string;
  date: string;
  opponent: string;
  ourScore: number;
  opponentScore: number;
  stats: MatchStat[];
}

export interface MatchStat {
  id: string; // Unique ID for the stat record itself
  playerId: string;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
}

export interface Announcement {
  id: string;
  message: string;
  timestamp: string; // ISO string
  readBy: string[]; // Array of parent user IDs who have read it
}

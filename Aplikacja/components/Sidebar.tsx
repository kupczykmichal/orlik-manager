import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useData } from '../hooks/useData';
import { Role } from '../types';
import { DashboardIcon, UsersIcon, CalendarIcon, SoccerBallIcon, StatsIcon, MessageSquareIcon } from './icons';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
}

interface NavItemType {
  id: string;
  label: string;
  icon: React.ReactElement;
  hasNotification?: boolean;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; hasNotification?: boolean }> = ({ icon, label, isActive, onClick, hasNotification }) => (
  <li
    onClick={onClick}
    className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors ${
      isActive
        ? 'bg-[#FF8C00] text-white font-bold shadow-lg'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-4 flex-1">{label}</span>
     {hasNotification && <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>}
  </li>
);

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const { user } = useAuth();
  const { announcements } = useData();

  const unreadCount = user && user.role === Role.PARENT
      ? announcements.filter(a => !a.readBy.includes(user.id)).length
      : 0;

  const coachNavItems: NavItemType[] = [
    { id: 'dashboard', label: 'Panel główny', icon: <DashboardIcon className="w-6 h-6" /> },
    { id: 'players', label: 'Zawodnicy', icon: <UsersIcon className="w-6 h-6" /> },
    { id: 'attendance', label: 'Obecności', icon: <CalendarIcon className="w-6 h-6" /> },
    { id: 'matches', label: 'Mecze', icon: <SoccerBallIcon className="w-6 h-6" /> },
    { id: 'stats', label: 'Statystyki', icon: <StatsIcon className="w-6 h-6" /> },
    { id: 'communication', label: 'Komunikacja', icon: <MessageSquareIcon className="w-6 h-6" /> },
  ];

  const parentNavItems: NavItemType[] = [
     { id: 'dashboard', label: 'Mój zawodnik', icon: <UsersIcon className="w-6 h-6" /> },
     { id: 'schedule', label: 'Terminarz', icon: <CalendarIcon className="w-6 h-6" /> },
     { id: 'announcements', label: 'Ogłoszenia', icon: <MessageSquareIcon className="w-6 h-6" />, hasNotification: unreadCount > 0 },
  ];

  const navItems: NavItemType[] = user?.role === Role.COACH ? coachNavItems : parentNavItems;

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col p-4">
      <div className="flex items-center gap-3 mb-10 px-2">
        <SoccerBallIcon className="w-8 h-8 text-[#FF8C00]"/>
        <span className="text-xl font-bold">PS GNIEZNO</span>
      </div>
      <nav>
        <ul>
          {navItems.map(item => (
            <NavItem 
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={currentView === item.id}
              onClick={() => setView(item.id)}
              hasNotification={item.hasNotification}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
};
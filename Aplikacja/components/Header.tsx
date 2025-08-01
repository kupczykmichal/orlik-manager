
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { LogoutIcon, ChevronDownIcon } from './icons';

interface HeaderProps {
    title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 text-white bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors"
        >
          <span>{user?.name}</span>
          <ChevronDownIcon className={`w-5 h-5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-gray-700 rounded-md shadow-lg py-1 z-20">
            <button
              onClick={logout}
              className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-gray-200 hover:bg-[#CC6600] transition-colors"
            >
              <LogoutIcon className="w-5 h-5" />
              Wyloguj
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

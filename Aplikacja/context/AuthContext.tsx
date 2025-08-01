import React, { createContext, useState, ReactNode } from 'react';
import { User, Role } from '../types';
import { PLAYERS } from '../constants';

interface AuthContextType {
  user: User | null;
  login: (credentials: { [key: string]: string }, role: Role) => Promise<boolean>;
  register: (credentials: { [key: string]: string }, role: Role) => Promise<{success: boolean, message: string}>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

// In a real app, this would be a database. For now, we simulate it with state.
const initialCoaches = [{ username: 'admin', password: 'panel' }];

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [registeredCoaches, setRegisteredCoaches] = useState(initialCoaches);

  const login = async (credentials: { [key: string]: string }, role: Role): Promise<boolean> => {
    // Simulate API call
    await new Promise(res => setTimeout(res, 500));

    if (role === Role.COACH) {
      const { username, password } = credentials;
      const foundCoach = registeredCoaches.find(coach => coach.username === username && coach.password === password);
      if (foundCoach) {
        setUser({ id: `coach_${foundCoach.username}`, name: foundCoach.username, role: Role.COACH });
        return true;
      }
    } else if (role === Role.PARENT) {
      const { parentCode, lastName } = credentials;
      const player = PLAYERS.find(p => p.parentCode.toLowerCase() === parentCode.toLowerCase() && p.lastName.toLowerCase() === lastName.toLowerCase());
      if (player) {
        setUser({
          id: `parent_${player.id}`,
          name: `Rodzic ${player.firstName} ${player.lastName}`,
          role: Role.PARENT,
          playerId: player.id
        });
        return true;
      }
    }
    return false;
  };
  
  const register = async (credentials: { [key: string]: string }, role: Role): Promise<{success: boolean, message: string}> => {
    await new Promise(res => setTimeout(res, 500));

    if (role === Role.COACH) {
        const { username, password, confirmPassword } = credentials;
        if (!username || !password) {
            return { success: false, message: 'Nazwa użytkownika i hasło są wymagane.' };
        }
        if (password !== confirmPassword) {
            return { success: false, message: 'Hasła nie są zgodne.' };
        }
        
        if (registeredCoaches.some(coach => coach.username === username)) {
            return { success: false, message: 'Ta nazwa użytkownika jest już zajęta.' };
        }

        // Add new coach to our simulated "database"
        setRegisteredCoaches(prev => [...prev, { username, password }]);
        
        // Log the new user in immediately
        setUser({ id: `coach_${username}`, name: username, role: Role.COACH });
        return { success: true, message: 'Rejestracja pomyślna!' };
    } else if (role === Role.PARENT) {
        // Parent "registration" is their first login with the code.
        const loggedIn = await login(credentials, role);
        if (loggedIn) {
            return { success: true, message: 'Rejestracja pomyślna! Zostałeś zalogowany.' };
        } else {
            return { success: false, message: 'Nieprawidłowy kod lub nazwisko. Skontaktuj się z trenerem.' };
        }
    }
    return { success: false, message: 'Wystąpił nieznany błąd.' };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
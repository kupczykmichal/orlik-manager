import React, { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { useData } from './hooks/useData';
import { LoginPage } from './pages/LoginPage';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { CoachDashboard } from './pages/coach/CoachDashboard';
import { PlayersPage } from './pages/coach/PlayersPage';
import { AttendancePage } from './pages/coach/AttendancePage';
import { MatchesPage } from './pages/coach/MatchesPage';
import { StatsPage } from './pages/coach/StatsPage';
import { CommunicationPage } from './pages/coach/CommunicationPage';
import { AnnouncementsPage } from './pages/parent/AnnouncementsPage';
import { ToastNotification } from './components/ToastNotification';
import { Role } from './types';

const MainLayout: React.FC = () => {
    const { user } = useAuth();
    const { announcements } = useData();
    const [view, setView] = useState('dashboard');
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        if (user?.role === Role.PARENT) {
            const hasUnread = announcements.some(a => !a.readBy.includes(user.id));
            if (hasUnread) {
                setShowToast(true);
            }
        }
    }, [user, announcements]);
    
    const renderView = () => {
        if (user?.role === Role.COACH) {
            switch (view) {
                case 'dashboard':
                    return <CoachDashboard setView={setView} />;
                case 'players':
                    return <PlayersPage />;
                case 'attendance':
                    return <AttendancePage />;
                case 'matches':
                    return <MatchesPage />;
                case 'stats':
                    return <StatsPage />;
                case 'communication':
                    return <CommunicationPage />;
                default:
                    return <CoachDashboard setView={setView} />;
            }
        } else if (user?.role === Role.PARENT) {
             switch (view) {
                case 'dashboard':
                    return <div className="p-8"><h1 className="text-white text-2xl">Panel Rodzica (w budowie)</h1></div>;
                case 'announcements':
                    return <AnnouncementsPage />;
                 case 'schedule':
                    return <div className="p-8"><h1 className="text-white text-2xl">Terminarz (w budowie)</h1></div>;
                default:
                    return <div className="p-8"><h1 className="text-white text-2xl">Panel Rodzica (w budowie)</h1></div>;
            }
        }
        return null;
    };
    
    const getHeaderTitle = () => {
        if (user?.role === Role.COACH) {
            switch(view) {
                case 'dashboard': return 'Panel Główny';
                case 'players': return 'Zarządzanie Zawodnikami';
                case 'attendance': return 'Obecności na Treningach';
                case 'matches': return 'Zarządzanie Meczami';
                case 'stats': return 'Statystyki Zawodników';
                case 'communication': return 'Komunikacja z Rodzicami';
                default: return 'Panel Trenera';
            }
        } else if (user?.role === Role.PARENT) {
            switch(view) {
                case 'dashboard': return 'Panel Rodzica';
                case 'announcements': return 'Ogłoszenia od Trenera';
                case 'schedule': return 'Terminarz';
                default: return 'Panel Rodzica';
            }
        }
        return 'ORLIK MANAGER';
    }

    return (
        <div className="flex h-screen bg-gray-900">
            <Sidebar currentView={view} setView={setView} />
            <main className="flex-1 flex flex-col overflow-hidden">
                <Header title={getHeaderTitle()} />
                <div className="flex-1 overflow-y-auto relative">
                    {renderView()}
                    <ToastNotification 
                        message="Masz nowe ogłoszenie od trenera!"
                        show={showToast}
                        onClose={() => setShowToast(false)}
                    />
                </div>
            </main>
        </div>
    );
};


const App: React.FC = () => {
  const { user } = useAuth();
  
  return user ? <MainLayout /> : <LoginPage />;
};

export default App;
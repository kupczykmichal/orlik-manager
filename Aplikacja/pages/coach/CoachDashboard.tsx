import React from 'react';
import { useData } from '../../hooks/useData';
import { UsersIcon, CalendarIcon, SoccerBallIcon, MessageSquareIcon } from '../../components/icons';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg flex items-center gap-6">
        <div className={`p-4 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

interface CoachDashboardProps {
    setView: (view: string) => void;
}

export const CoachDashboard: React.FC<CoachDashboardProps> = ({ setView }) => {
    const { players, matches } = useData();
    const totalPlayers = players.length;
    const lastMatch = matches.length > 0 ? matches.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0] : null;
    const lastMatchResult = lastMatch ? `${lastMatch.ourScore} - ${lastMatch.opponentScore}` : 'Brak';
    const lastMatchResultType = lastMatch ? (lastMatch.ourScore > lastMatch.opponentScore ? 'Wygrana' : (lastMatch.ourScore < lastMatch.opponentScore ? 'Przegrana' : 'Remis')) : 'Brak meczy';


    return (
        <div className="p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Witaj Trenerze!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                    title="Liczba zawodników"
                    value={totalPlayers.toString()}
                    icon={<UsersIcon className="w-8 h-8 text-white"/>}
                    color="bg-[#228B22]"
                />
                <StatCard 
                    title="Najbliższy trening"
                    value="Jutro, 17:00"
                    icon={<CalendarIcon className="w-8 h-8 text-white"/>}
                    color="bg-[#FF8C00]"
                />
                <StatCard 
                    title={`Ostatni mecz (${lastMatchResultType})`}
                    value={lastMatchResult}
                    icon={<SoccerBallIcon className="w-8 h-8 text-white"/>}
                    color="bg-blue-600"
                />
            </div>

            <div className="mt-10 bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-white mb-4">Szybkie akcje</h3>
                <div className="flex flex-wrap gap-4">
                    <button onClick={() => setView('matches')} className="bg-[#228B22] hover:bg-[#1A5F1A] text-white font-bold py-2 px-4 rounded-lg transition-colors">Dodaj nowy mecz</button>
                    <button onClick={() => setView('attendance')} className="bg-[#FF8C00] hover:bg-[#CC6600] text-white font-bold py-2 px-4 rounded-lg transition-colors">Sprawdź obecność</button>
                    <button onClick={() => setView('communication')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">Wyślij ogłoszenie</button>
                </div>
            </div>
        </div>
    );
};
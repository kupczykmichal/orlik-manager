import React, { useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { SoccerBallIcon, UsersIcon } from '../../components/icons';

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

// Define an interface for the aggregated stats
interface PlayerStatSummary {
    id: string;
    name: string;
    goals: number;
    assists: number;
    matchesPlayed: number;
}


export const StatsPage: React.FC = () => {
    const { players, matches } = useData();

    const playerStats: PlayerStatSummary[] = useMemo(() => {
        // Initialize a map with each player's ID and a stats object.
        const statsMap = new Map<string, PlayerStatSummary>(
            players.map(p => [
                p.id,
                {
                    id: p.id,
                    name: `${p.firstName} ${p.lastName}`,
                    goals: 0,
                    assists: 0,
                    matchesPlayed: 0
                }
            ])
        );

        matches.forEach(match => {
            const playersInMatch = new Set<string>();
            match.stats.forEach(stat => {
                if (statsMap.has(stat.playerId)) {
                    const currentStats = statsMap.get(stat.playerId)!;
                    currentStats.goals += stat.goals;
                    currentStats.assists += stat.assists;
                    playersInMatch.add(stat.playerId);
                }
            });
            // A player is considered to have played a match if they have a stat entry for it.
            for (const playerId of playersInMatch) {
                statsMap.get(playerId)!.matchesPlayed += 1;
            }
        });

        return Array.from(statsMap.values());
    }, [players, matches]);
    
    const topScorer = useMemo(() => {
        if(playerStats.length === 0) return { name: 'Brak danych', goals: 0 };
        return playerStats.reduce((prev, current) => (current.goals > prev.goals ? current : prev));
    }, [playerStats]);

    const topAssistant = useMemo(() => {
        if(playerStats.length === 0) return { name: 'Brak danych', assists: 0 };
        return playerStats.reduce((prev, current) => (current.assists > prev.assists ? current : prev));
    }, [playerStats]);

    return (
        <div className="p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Statystyki Sezonu</h2>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard 
                    title="Król Strzelców"
                    value={topScorer.name}
                    icon={<SoccerBallIcon className="w-8 h-8 text-white"/>}
                    color="bg-[#FF8C00]"
                />
                <StatCard 
                    title="Liczba bramek"
                    value={topScorer.goals.toString()}
                    icon={<SoccerBallIcon className="w-8 h-8 text-white"/>}
                    color="bg-gray-600"
                />
                 <StatCard 
                    title="Najlepszy Asystent"
                    value={topAssistant.name}
                    icon={<UsersIcon className="w-8 h-8 text-white"/>}
                    color="bg-[#228B22]"
                />
            </div>


            <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3">Zawodnik</th>
                                <th scope="col" className="px-6 py-3 text-center">Rozegrane mecze</th>
                                <th scope="col" className="px-6 py-3 text-center">Bramki</th>
                                <th scope="col" className="px-6 py-3 text-center">Asysty</th>
                            </tr>
                        </thead>
                        <tbody>
                            {playerStats.sort((a, b) => b.goals - a.goals).map((player) => (
                                <tr key={player.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{player.name}</td>
                                    <td className="px-6 py-4 text-center">{player.matchesPlayed}</td>
                                    <td className="px-6 py-4 text-center font-bold">{player.goals}</td>
                                    <td className="px-6 py-4 text-center">{player.assists}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
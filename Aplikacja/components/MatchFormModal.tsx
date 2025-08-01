
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Match, Player, MatchStat } from '../types';

interface MatchFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (match: Omit<Match, 'id'> | Match) => void;
    matchToEdit?: Match;
    players: Player[];
}

const getInitialState = (players: Player[]): Omit<Match, 'id'> => ({
    date: new Date().toISOString().split('T')[0],
    opponent: '',
    ourScore: 0,
    opponentScore: 0,
    stats: players.map(p => ({ id: p.id, playerId: p.id, goals: 0, assists: 0, yellowCards: 0, redCards: 0 })),
});

export const MatchFormModal: React.FC<MatchFormModalProps> = ({ isOpen, onClose, onSave, matchToEdit, players }) => {
    const [matchData, setMatchData] = useState(getInitialState(players));

    useEffect(() => {
        if (isOpen) {
            if (matchToEdit) {
                 // Ensure all players are in the stats, even if they didn't have stats before
                const existingStatsMap = new Map(matchToEdit.stats.map(s => [s.playerId, s]));
                const fullStats = players.map(p => {
                    return existingStatsMap.get(p.id) || { id: p.id, playerId: p.id, goals: 0, assists: 0, yellowCards: 0, redCards: 0 };
                });
                setMatchData({ ...matchToEdit, stats: fullStats });
            } else {
                setMatchData(getInitialState(players));
            }
        }
    }, [matchToEdit, players, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setMatchData(prev => ({ ...prev, [name]: type === 'number' ? parseInt(value) || 0 : value }));
    };

    const handleStatChange = (playerId: string, field: keyof Omit<MatchStat, 'id' | 'playerId'>, value: number) => {
        setMatchData(prev => ({
            ...prev,
            stats: prev.stats.map(stat => 
                stat.playerId === playerId ? { ...stat, [field]: value } : stat
            )
        }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Filter out stats for players who did not participate (all zeros)
        const finalStats = matchData.stats.filter(s => s.goals > 0 || s.assists > 0 || s.yellowCards > 0 || s.redCards > 0);
        onSave({ ...matchData, stats: finalStats });
    };

    const commonInputClasses = "w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00]";

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={matchToEdit ? 'Edytuj mecz' : 'Dodaj mecz'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Przeciwnik</label>
                        <input type="text" name="opponent" value={matchData.opponent} onChange={handleChange} className={commonInputClasses} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Data</label>
                        <input type="date" name="date" value={matchData.date} onChange={handleChange} className={commonInputClasses} required />
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Bramki PS Gniezno</label>
                        <input type="number" name="ourScore" value={matchData.ourScore} onChange={handleChange} className={commonInputClasses} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Bramki przeciwnika</label>
                        <input type="number" name="opponentScore" value={matchData.opponentScore} onChange={handleChange} className={commonInputClasses} />
                    </div>
                </div>
                
                <h4 className="text-lg font-semibold text-white pt-2 border-t border-gray-700">Statystyki zawodników</h4>
                <div className="space-y-2">
                    {matchData.stats.map(stat => {
                        const player = players.find(p => p.id === stat.playerId);
                        if(!player) return null;
                        return (
                            <div key={stat.playerId} className="grid grid-cols-[1fr_auto_auto] gap-x-3 items-center">
                                <label className="text-gray-300 truncate">{player.firstName} {player.lastName}</label>
                                <div className="flex items-center gap-1">
                                    <label className="text-sm text-gray-400">G:</label>
                                    <input type="number" min="0" value={stat.goals} onChange={(e) => handleStatChange(stat.playerId, 'goals', parseInt(e.target.value))} className={`${commonInputClasses} w-16 text-center`} />
                                </div>
                                <div className="flex items-center gap-1">
                                    <label className="text-sm text-gray-400">A:</label>
                                    <input type="number" min="0" value={stat.assists} onChange={(e) => handleStatChange(stat.playerId, 'assists', parseInt(e.target.value))} className={`${commonInputClasses} w-16 text-center`} />
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="pt-4 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="py-2 px-4 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-lg transition-colors">
                        Anuluj
                    </button>
                    <button type="submit" className="py-2 px-4 bg-[#228B22] hover:bg-[#1A5F1A] text-white font-bold rounded-lg transition-colors">
                        Zapisz
                    </button>
                </div>
            </form>
        </Modal>
    );
};

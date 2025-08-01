import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { Match } from '../../types';
import { SoccerBallIcon, ChevronDownIcon } from '../../components/icons';
import { MatchFormModal } from '../../components/MatchFormModal';
import { ConfirmModal } from '../../components/ConfirmModal';


export const MatchesPage: React.FC = () => {
    const { matches, players, getPlayerById, addMatch, updateMatch, deleteMatch } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [matchToEdit, setMatchToEdit] = useState<Match | undefined>(undefined);
    const [matchToDelete, setMatchToDelete] = useState<Match | null>(null);
    const [expandedMatchId, setExpandedMatchId] = useState<string | null>(null);

    const handleOpenModalForCreate = () => {
        setMatchToEdit(undefined);
        setIsModalOpen(true);
    };

    const handleOpenModalForEdit = (match: Match) => {
        setMatchToEdit(match);
        setIsModalOpen(true);
    };
    
    const handleSaveMatch = (matchData: Omit<Match, 'id'> | Match) => {
        if ('id' in matchData) {
            updateMatch(matchData);
        } else {
            addMatch(matchData);
        }
        setIsModalOpen(false);
    }
    
    const openDeleteConfirm = (match: Match) => {
        setMatchToDelete(match);
        setIsConfirmOpen(true);
    };

    const handleDeleteMatch = () => {
        if (matchToDelete) {
            deleteMatch(matchToDelete.id);
        }
        setIsConfirmOpen(false);
        setMatchToDelete(null);
    };
    
    const toggleExpandMatch = (matchId: string) => {
        setExpandedMatchId(prev => (prev === matchId ? null : matchId));
    };

    return (
        <div className="p-8">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-white">Zarządzanie Meczami</h2>
                <button 
                    onClick={handleOpenModalForCreate}
                    className="bg-[#228B22] hover:bg-[#1A5F1A] text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Dodaj mecz
                </button>
            </div>
            
            <div className="space-y-4">
                {matches.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(match => {
                    const isExpanded = expandedMatchId === match.id;
                    const resultColor = match.ourScore > match.opponentScore ? 'bg-green-500/20 border-green-500' : match.ourScore < match.opponentScore ? 'bg-red-500/20 border-red-500' : 'bg-yellow-500/20 border-yellow-500';

                    return (
                        <div key={match.id} className={`bg-gray-800 rounded-xl shadow-lg transition-all duration-300 border-l-4 ${resultColor}`}>
                            <div className="p-4 flex items-center justify-between cursor-pointer" onClick={() => toggleExpandMatch(match.id)}>
                                <div className="flex items-center gap-4">
                                    <SoccerBallIcon className="w-8 h-8 text-[#FF8C00]"/>
                                    <div>
                                        <p className="font-bold text-white text-lg">PS Gniezno vs {match.opponent}</p>
                                        <p className="text-sm text-gray-400">{match.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <p className="text-2xl font-bold text-white">{match.ourScore} - {match.opponentScore}</p>
                                    <ChevronDownIcon className={`w-6 h-6 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}/>
                                </div>
                            </div>
                            
                            {isExpanded && (
                                <div className="border-t border-gray-700 p-4">
                                    <h4 className="font-semibold text-white mb-2">Statystyki zawodników w tym meczu:</h4>
                                    <ul className="text-gray-300 space-y-1 pl-2">
                                        {match.stats.length > 0 ? match.stats.map(stat => {
                                            const player = getPlayerById(stat.playerId);
                                            return (
                                                <li key={stat.id} className="flex justify-between">
                                                    <span>{player ? `${player.firstName} ${player.lastName}`: 'Nieznany Zawodnik'}</span>
                                                    <span className="font-mono">
                                                        {stat.goals > 0 && `Bramki: ${stat.goals} `}
                                                        {stat.assists > 0 && `Asysty: ${stat.assists}`}
                                                    </span>
                                                </li>
                                            );
                                        }) : (
                                            <li>Brak szczegółowych statystyk dla tego meczu.</li>
                                        )}
                                    </ul>
                                    <div className="flex justify-end gap-2 mt-4">
                                        <button onClick={() => handleOpenModalForEdit(match)} className="text-sm font-medium text-[#FF8C00] hover:underline">Edytuj</button>
                                        <button onClick={() => openDeleteConfirm(match)} className="text-sm font-medium text-red-500 hover:underline">Usuń</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <MatchFormModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveMatch}
                matchToEdit={matchToEdit}
                players={players}
            />

            <ConfirmModal
                isOpen={isConfirmOpen}
                onClose={() => setIsConfirmOpen(false)}
                onConfirm={handleDeleteMatch}
                title="Potwierdź usunięcie"
                message={`Czy na pewno chcesz usunąć mecz z drużyną ${matchToDelete?.opponent}? Tej operacji nie można cofnąć.`}
            />
        </div>
    );
};
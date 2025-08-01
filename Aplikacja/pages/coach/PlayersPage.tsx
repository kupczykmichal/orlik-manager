import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { Player } from '../../types';
import { PlayerFormModal } from '../../components/PlayerFormModal';
import { ConfirmModal } from '../../components/ConfirmModal';


export const PlayersPage: React.FC = () => {
    const { players, addPlayer, updatePlayer, deletePlayer } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [playerToEdit, setPlayerToEdit] = useState<Player | undefined>(undefined);
    const [playerToDelete, setPlayerToDelete] = useState<Player | null>(null);


    const handleOpenModalForCreate = () => {
        setPlayerToEdit(undefined);
        setIsModalOpen(true);
    };

    const handleOpenModalForEdit = (player: Player) => {
        setPlayerToEdit(player);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setPlayerToEdit(undefined);
    };

    const handleSavePlayer = (player: Player) => {
        if (player.id) {
            updatePlayer(player);
        } else {
            // The addPlayer function from the data context handles ID generation.
            // We just need to pass the player data without an 'id' property.
            const { id, ...playerData } = player;
            addPlayer(playerData);
        }
        handleCloseModal();
    };

    const openDeleteConfirm = (player: Player) => {
        setPlayerToDelete(player);
        setIsConfirmOpen(true);
    };

    const closeDeleteConfirm = () => {
        setPlayerToDelete(null);
        setIsConfirmOpen(false);
    };

    const handleDeletePlayer = () => {
        if (playerToDelete) {
            deletePlayer(playerToDelete.id);
        }
        closeDeleteConfirm();
    };


    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-white">Lista zawodników</h2>
                <button 
                    onClick={handleOpenModalForCreate}
                    className="bg-[#228B22] hover:bg-[#1A5F1A] text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Dodaj zawodnika
                </button>
            </div>

            <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3">Imię i Nazwisko</th>
                                <th scope="col" className="px-6 py-3 text-center">Nr</th>
                                <th scope="col" className="px-6 py-3">Pozycja</th>
                                <th scope="col" className="px-6 py-3">Data ur.</th>
                                <th scope="col" className="px-6 py-3">Kontakt do rodzica</th>
                                <th scope="col" className="px-6 py-3 text-center">Akcje</th>
                            </tr>
                        </thead>
                        <tbody>
                            {players.map((player) => (
                                <tr key={player.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{player.firstName} {player.lastName}</td>
                                    <td className="px-6 py-4 text-center">{player.shirtNumber}</td>
                                    <td className="px-6 py-4">{player.position}</td>
                                    <td className="px-6 py-4">{player.birthDate}</td>
                                    <td className="px-6 py-4">{player.parentContact}</td>
                                    <td className="px-6 py-4 text-center whitespace-nowrap">
                                        <button onClick={() => handleOpenModalForEdit(player)} className="font-medium text-[#FF8C00] hover:underline mr-4">Edytuj</button>
                                        <button onClick={() => openDeleteConfirm(player)} className="font-medium text-red-500 hover:underline">Usuń</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <PlayerFormModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSavePlayer}
                playerToEdit={playerToEdit}
            />

            <ConfirmModal
                isOpen={isConfirmOpen}
                onClose={closeDeleteConfirm}
                onConfirm={handleDeletePlayer}
                title="Potwierdź usunięcie"
                message={`Czy na pewno chcesz usunąć zawodnika ${playerToDelete?.firstName} ${playerToDelete?.lastName}? Tej operacji nie można cofnąć.`}
            />

        </div>
    );
};
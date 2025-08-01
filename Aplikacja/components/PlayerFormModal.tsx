
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Player } from '../types';

interface PlayerFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (player: Player) => void;
    playerToEdit?: Player;
}

const initialPlayerState: Omit<Player, 'id'> = {
    firstName: '',
    lastName: '',
    position: 'Pomocnik',
    shirtNumber: 0,
    birthDate: '',
    parentContact: '',
    parentCode: '',
};

export const PlayerFormModal: React.FC<PlayerFormModalProps> = ({ isOpen, onClose, onSave, playerToEdit }) => {
    const [player, setPlayer] = useState<Partial<Player>>(initialPlayerState);

    useEffect(() => {
        if (playerToEdit) {
            setPlayer(playerToEdit);
        } else {
            setPlayer(initialPlayerState);
        }
    }, [playerToEdit, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setPlayer(prev => ({ ...prev, [name]: name === 'shirtNumber' ? parseInt(value) || 0 : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Basic validation
        if (!player.firstName || !player.lastName || !player.birthDate) {
            alert('Proszę wypełnić wszystkie wymagane pola.');
            return;
        }
        onSave(player as Player);
    };

    const commonInputClasses = "w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition-colors";

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={playerToEdit ? 'Edytuj zawodnika' : 'Dodaj zawodnika'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Imię</label>
                        <input type="text" name="firstName" value={player.firstName || ''} onChange={handleChange} className={commonInputClasses} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Nazwisko</label>
                        <input type="text" name="lastName" value={player.lastName || ''} onChange={handleChange} className={commonInputClasses} required />
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Pozycja</label>
                        <select name="position" value={player.position} onChange={handleChange} className={commonInputClasses}>
                            <option>Bramkarz</option>
                            <option>Obrońca</option>
                            <option>Pomocnik</option>
                            <option>Napastnik</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Numer na koszulce</label>
                        <input type="number" name="shirtNumber" value={player.shirtNumber || ''} onChange={handleChange} className={commonInputClasses} required />
                    </div>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Data urodzenia</label>
                    <input type="date" name="birthDate" value={player.birthDate || ''} onChange={handleChange} className={commonInputClasses} required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Kontakt do rodzica</label>
                        <input type="tel" name="parentContact" value={player.parentContact || ''} onChange={handleChange} className={commonInputClasses} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Kod rodzica</label>
                        <input type="text" name="parentCode" value={player.parentCode || ''} onChange={handleChange} className={commonInputClasses} />
                    </div>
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

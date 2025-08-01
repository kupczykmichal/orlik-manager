import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { MessageSquareIcon } from '../../components/icons';

export const CommunicationPage: React.FC = () => {
    const { announcements, sendAnnouncement } = useData();
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            sendAnnouncement(message.trim());
            setMessage('');
        }
    };

    return (
        <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-gray-800 rounded-xl shadow-lg p-6 h-fit">
                    <h3 className="text-xl font-bold text-white mb-4">Wyślij nowe ogłoszenie</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="announcement-message" className="block text-sm font-medium text-gray-300 mb-1">
                                Treść wiadomości
                            </label>
                            <textarea
                                id="announcement-message"
                                name="message"
                                rows={5}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition-colors"
                                placeholder="Wpisz treść ogłoszenia dla rodziców..."
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3 bg-[#228B22] hover:bg-[#1A5F1A] text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            <MessageSquareIcon className="w-5 h-5" />
                            Wyślij
                        </button>
                    </form>
                </div>

                <div className="lg:col-span-2 bg-gray-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-4">Historia ogłoszeń</h3>
                    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                        {announcements.length > 0 ? (
                            announcements.map(announcement => (
                                <div key={announcement.id} className="bg-gray-700 p-4 rounded-lg">
                                    <p className="text-gray-200 mb-2">{announcement.message}</p>
                                    <p className="text-xs text-gray-400 text-right">
                                        Wysłano: {new Date(announcement.timestamp).toLocaleString('pl-PL')}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-gray-400 py-8">
                                <p>Brak wysłanych ogłoszeń.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

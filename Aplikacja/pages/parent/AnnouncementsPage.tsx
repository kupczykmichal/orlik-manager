import React, { useEffect } from 'react';
import { useData } from '../../hooks/useData';
import { useAuth } from '../../hooks/useAuth';
import { MessageSquareIcon } from '../../components/icons';

export const AnnouncementsPage: React.FC = () => {
    const { user } = useAuth();
    const { announcements, markAnnouncementsAsRead } = useData();

    useEffect(() => {
        if (user) {
            markAnnouncementsAsRead(user.id);
        }
    }, [user, markAnnouncementsAsRead]);

    return (
        <div className="p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Ogłoszenia od Trenera</h2>
            <div className="bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
                    {announcements.length > 0 ? (
                        announcements.map(announcement => (
                            <div key={announcement.id} className="bg-gray-700 p-4 rounded-lg border-l-4 border-[#FF8C00]">
                                <p className="text-gray-200 mb-2 whitespace-pre-wrap">{announcement.message}</p>
                                <p className="text-xs text-gray-400 text-right">
                                    Otrzymano: {new Date(announcement.timestamp).toLocaleString('pl-PL')}
                                </p>
                            </div>
                        ))
                    ) : (
                        <div className="text-center text-gray-400 py-12 flex flex-col items-center gap-4">
                            <MessageSquareIcon className="w-12 h-12 text-gray-500" />
                            <p className="text-lg">Brak aktualnych ogłoszeń od trenera.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

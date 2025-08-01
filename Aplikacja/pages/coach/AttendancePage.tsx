import React, { useState, useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { CalendarIcon } from '../../components/icons';
import { ConfirmModal } from '../../components/ConfirmModal';

export const AttendancePage: React.FC = () => {
    const { trainings, players, addTraining, deleteTraining, updateTrainingAttendance, getPlayerById } = useData();
    const [selectedTrainingId, setSelectedTrainingId] = useState<string | null>(trainings[0]?.id || null);
    const [newTrainingDate, setNewTrainingDate] = useState('');
    const [trainingToDelete, setTrainingToDelete] = useState<string | null>(null);
    
    const today = new Date();
    const [selectedMonth, setSelectedMonth] = useState(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`);


    const handleAddTraining = () => {
        if (newTrainingDate) {
            addTraining({ date: newTrainingDate, time: '17:00' }); // Default time
            setNewTrainingDate('');
        }
    };
    
    const openDeleteConfirm = (trainingId: string) => {
        setTrainingToDelete(trainingId);
    };

    const closeDeleteConfirm = () => {
        setTrainingToDelete(null);
    };

    const handleDelete = () => {
        if(trainingToDelete) {
            deleteTraining(trainingToDelete);
            if(selectedTrainingId === trainingToDelete) {
                const remainingTrainings = trainings.filter(t => t.id !== trainingToDelete);
                setSelectedTrainingId(remainingTrainings[0]?.id || null)
            }
        }
        closeDeleteConfirm();
    };


    const selectedTraining = trainings.find(t => t.id === selectedTrainingId);
    
    const attendanceStats = useMemo(() => {
        const [year, month] = selectedMonth.split('-').map(Number);
        const trainingsInMonth = trainings.filter(t => {
            const trainingDate = new Date(t.date);
            return trainingDate.getFullYear() === year && trainingDate.getMonth() + 1 === month;
        });

        if (trainingsInMonth.length === 0) {
            return { groupPercentage: 0, individualStats: [] };
        }

        let totalPresent = 0;
        let totalPossible = 0;
        
        const individualStatsMap = new Map(players.map(p => [p.id, { present: 0, total: 0, name: `${p.firstName} ${p.lastName}` }]));

        trainingsInMonth.forEach(training => {
            training.attendance.forEach(att => {
                if(individualStatsMap.has(att.playerId)){
                    totalPossible++;
                    const stat = individualStatsMap.get(att.playerId)!;
                    stat.total++;
                    if (att.present) {
                        totalPresent++;
                        stat.present++;
                    }
                }
            });
        });
        
        const groupPercentage = totalPossible > 0 ? Math.round((totalPresent / totalPossible) * 100) : 0;
        const individualStats = Array.from(individualStatsMap.values()).map(stat => ({
            ...stat,
            percentage: stat.total > 0 ? Math.round((stat.present / stat.total) * 100) : 0,
        })).sort((a, b) => b.percentage - a.percentage);

        return { groupPercentage, individualStats };

    }, [selectedMonth, trainings, players]);

    return (
        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            {/* Left Column for Attendance Management */}
            <div className="flex flex-col gap-4">
                 <div className="bg-gray-800 rounded-xl shadow-lg p-4 flex flex-col h-full">
                    <h3 className="text-xl font-bold text-white mb-4">Zarządzanie obecnością</h3>
                    <div className="flex gap-2 mb-4">
                        <input 
                            type="date"
                            value={newTrainingDate}
                            onChange={(e) => setNewTrainingDate(e.target.value)}
                            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00] text-white"
                        />
                        <button onClick={handleAddTraining} className="bg-[#228B22] hover:bg-[#1A5F1A] text-white font-bold p-2 rounded-lg transition-colors">
                            +
                        </button>
                    </div>
                    <ul className="overflow-y-auto space-y-2 mb-4 flex-grow">
                        {trainings.map(training => (
                            <li 
                                key={training.id}
                                onClick={() => setSelectedTrainingId(training.id)}
                                className={`p-3 rounded-lg cursor-pointer transition-colors flex justify-between items-center ${selectedTrainingId === training.id ? 'bg-[#FF8C00] text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
                            >
                                <div className="flex items-center gap-3">
                                    <CalendarIcon className="w-5 h-5"/>
                                    <span>{training.date}</span>
                                </div>
                                <button onClick={(e) => { e.stopPropagation(); openDeleteConfirm(training.id);}} className="text-red-400 hover:text-red-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                </button>
                            </li>
                        ))}
                    </ul>
                    {selectedTraining ? (
                        <div>
                            <h2 className="text-xl font-bold text-white mb-2">Obecność - {selectedTraining.date}</h2>
                            <div className="overflow-y-auto max-h-80">
                                <ul className="space-y-3">
                                    {selectedTraining.attendance.map(att => {
                                        const player = getPlayerById(att.playerId);
                                        if (!player) return null;
                                        return (
                                            <li key={att.playerId} className="bg-gray-700 p-3 rounded-lg flex justify-between items-center">
                                                <span className="font-medium text-white">{player.firstName} {player.lastName}</span>
                                                <label className="flex items-center cursor-pointer">
                                                    <input 
                                                        type="checkbox" 
                                                        checked={att.present}
                                                        onChange={(e) => updateTrainingAttendance(selectedTraining.id, att.playerId, e.target.checked)}
                                                        className="form-checkbox h-5 w-5 text-[#228B22] bg-gray-600 border-gray-500 rounded focus:ring-offset-0 focus:ring-2 focus:ring-[#228B22] transition"
                                                    />
                                                </label>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <h3 className="text-lg">Wybierz trening z listy</h3>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Column for Attendance Analysis */}
            <div className="bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-4">Analiza Frekwencji</h3>
                 <div className="mb-4">
                    <label htmlFor="month-select" className="block text-sm font-medium text-gray-300 mb-1">Wybierz miesiąc</label>
                    <input
                        type="month"
                        id="month-select"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00] text-white"
                    />
                </div>
                
                <div className="text-center bg-gray-700 p-4 rounded-lg mb-4">
                    <p className="text-gray-400">Frekwencja grupowa</p>
                    <p className="text-4xl font-bold text-[#FF8C00]">{attendanceStats.groupPercentage}%</p>
                </div>

                <h4 className="text-lg font-semibold text-white mb-2">Frekwencja indywidualna</h4>
                <div className="overflow-y-auto flex-grow">
                    <ul className="space-y-2">
                        {attendanceStats.individualStats.map(stat => (
                             <li key={stat.name} className="bg-gray-700 p-3 rounded-lg flex justify-between items-center">
                                <span className="font-medium text-white">{stat.name}</span>
                                <div className="text-right">
                                    <span className="font-bold text-lg text-white">{stat.percentage}%</span>
                                    <span className="text-xs text-gray-400 ml-2">({stat.present}/{stat.total})</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

             <ConfirmModal
                isOpen={!!trainingToDelete}
                onClose={closeDeleteConfirm}
                onConfirm={handleDelete}
                title="Potwierdź usunięcie"
                message={`Czy na pewno chcesz usunąć ten trening? Tej operacji nie można cofnąć.`}
            />
        </div>
    );
};
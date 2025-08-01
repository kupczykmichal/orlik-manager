import { Player, Match, Training, Announcement } from './types';

export const PLAYERS: Player[] = [
  { id: '1', firstName: 'Jan', lastName: 'Kowalski', position: 'Napastnik', shirtNumber: 10, birthDate: '2012-03-15', parentContact: '501-123-456', parentCode: 'KOD123' },
  { id: '2', firstName: 'Adam', lastName: 'Nowak', position: 'Pomocnik', shirtNumber: 8, birthDate: '2012-05-22', parentContact: '502-234-567', parentCode: 'KOD234' },
  { id: '3', firstName: 'Piotr', lastName: 'Wiśniewski', position: 'Obrońca', shirtNumber: 4, birthDate: '2012-01-10', parentContact: '503-345-678', parentCode: 'KOD345' },
  { id: '4', firstName: 'Krzysztof', lastName: 'Wójcik', position: 'Bramkarz', shirtNumber: 1, birthDate: '2012-08-01', parentContact: '504-456-789', parentCode: 'KOD456' },
  { id: '5', firstName: 'Marek', lastName: 'Kamiński', position: 'Obrońca', shirtNumber: 5, birthDate: '2013-02-28', parentContact: '505-567-890', parentCode: 'KOD567' },
  { id: '6', firstName: 'Tomasz', lastName: 'Zieliński', position: 'Pomocnik', shirtNumber: 6, birthDate: '2012-11-11', parentContact: '506-678-901', parentCode: 'KOD678' },
  { id: '7', firstName: 'Andrzej', lastName: 'Szymański', position: 'Napastnik', shirtNumber: 9, birthDate: '2012-07-19', parentContact: '507-789-012', parentCode: 'KOD789' },
  { id: '8', firstName: 'Michał', lastName: 'Woźniak', position: 'Pomocnik', shirtNumber: 7, birthDate: '2013-04-05', parentContact: '508-890-123', parentCode: 'KOD890' },
  { id: '9', firstName: 'Paweł', lastName: 'Dąbrowski', position: 'Obrońca', shirtNumber: 2, birthDate: '2012-09-30', parentContact: '509-901-234', parentCode: 'KOD901' },
  { id: '10', firstName: 'Grzegorz', lastName: 'Lewandowski', position: 'Pomocnik', shirtNumber: 11, birthDate: '2013-01-25', parentContact: '510-012-345', parentCode: 'KOD012' },
  { id: '11', firstName: 'Jakub', lastName: 'Jankowski', position: 'Obrońca', shirtNumber: 3, birthDate: '2012-06-12', parentContact: '511-123-456', parentCode: 'KOD112' },
  { id: '12', firstName: 'Bartosz', lastName: 'Mazur', position: 'Napastnik', shirtNumber: 14, birthDate: '2013-03-03', parentContact: '512-234-567', parentCode: 'KOD122' },
  { id: '13', firstName: 'Marcin', lastName: 'Kaczmarek', position: 'Bramkarz', shirtNumber: 12, birthDate: '2012-12-07', parentContact: '513-345-678', parentCode: 'KOD132' },
  { id: '14', firstName: 'Cezary', lastName: 'Grabowski', position: 'Pomocnik', shirtNumber: 15, birthDate: '2013-06-18', parentContact: '514-456-789', parentCode: 'KOD142' },
  { id: '15', firstName: 'Mateusz', lastName: 'Piotrowski', position: 'Obrońca', shirtNumber: 16, birthDate: '2012-10-21', parentContact: '515-567-890', parentCode: 'KOD152' },
];

export const MATCHES: Match[] = [
    {
        id: 'match1',
        date: '2024-05-18',
        opponent: 'Unia Swarzędz',
        ourScore: 3,
        opponentScore: 1,
        stats: [
            { id: 'stat1_1', playerId: '1', goals: 2, assists: 0, yellowCards: 0, redCards: 0 },
            { id: 'stat1_2', playerId: '7', goals: 1, assists: 1, yellowCards: 0, redCards: 0 },
            { id: 'stat1_3', playerId: '2', goals: 0, assists: 1, yellowCards: 1, redCards: 0 },
        ],
    },
    {
        id: 'match2',
        date: '2024-05-25',
        opponent: 'Kotwica Kórnik',
        ourScore: 2,
        opponentScore: 2,
        stats: [
            { id: 'stat2_1', playerId: '1', goals: 1, assists: 0, yellowCards: 0, redCards: 0 },
            { id: 'stat2_2', playerId: '12', goals: 1, assists: 0, yellowCards: 0, redCards: 0 },
            { id: 'stat2_3', playerId: '8', goals: 0, assists: 2, yellowCards: 0, redCards: 0 },
        ],
    },
];

export const TRAININGS: Training[] = [
    {
        id: 'train1',
        date: '2024-05-20',
        time: '17:00',
        attendance: PLAYERS.map(p => ({
            playerId: p.id,
            present: Math.random() > 0.1, // ~90% attendance
            reason: '',
        })),
    },
    {
        id: 'train2',
        date: '2024-05-22',
        time: '17:00',
        attendance: PLAYERS.map(p => ({
            playerId: p.id,
            present: Math.random() > 0.15, // ~85% attendance
            reason: '',
        })),
    },
];

export const ANNOUNCEMENTS: Announcement[] = [];

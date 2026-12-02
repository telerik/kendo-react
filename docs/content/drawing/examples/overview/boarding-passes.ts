export interface BoardingPass {
    airline: string;
    flightNumber: string;
    passenger: string;
    fareClass: string;
    fromCode: string;
    fromCity: string;
    toCode: string;
    toCity: string;
    gate: string;
    seat: string;
    boardingTime: string;
    date: string;
    accentStart: string;
    accentEnd: string;
}

export const BOARDING_PASSES: BoardingPass[] = [
    {
        airline: 'SKYLARK AIRWAYS',
        flightNumber: 'SK 482',
        passenger: 'A. Novak',
        fareClass: 'BUSINESS',
        fromCode: 'JFK',
        fromCity: 'New York',
        toCode: 'LHR',
        toCity: 'London',
        gate: 'B12',
        seat: '4A',
        boardingTime: '17:35',
        date: '12 Oct 2026',
        accentStart: '#0b3d91',
        accentEnd: '#2f6fed'
    },
    {
        airline: 'PACIFIC WING',
        flightNumber: 'PW 117',
        passenger: 'M. Chen',
        fareClass: 'ECONOMY',
        fromCode: 'SFO',
        fromCity: 'San Francisco',
        toCode: 'NRT',
        toCity: 'Tokyo',
        gate: 'A04',
        seat: '22C',
        boardingTime: '10:05',
        date: '3 Nov 2026',
        accentStart: '#7a1f3d',
        accentEnd: '#d1495b'
    },
    {
        airline: 'AURORA JET',
        flightNumber: 'AJ 830',
        passenger: 'L. Dubois',
        fareClass: 'FIRST',
        fromCode: 'ORD',
        fromCity: 'Chicago',
        toCode: 'CDG',
        toCity: 'Paris',
        gate: 'C22',
        seat: '1D',
        boardingTime: '19:50',
        date: '28 Sep 2026',
        accentStart: '#1c5c46',
        accentEnd: '#3fae8a'
    },
    {
        airline: 'SOUTHERN CROSS',
        flightNumber: 'SX 356',
        passenger: 'R. Kavanagh',
        fareClass: 'ECONOMY',
        fromCode: 'LAX',
        fromCity: 'Los Angeles',
        toCode: 'SYD',
        toCity: 'Sydney',
        gate: 'D07',
        seat: '31F',
        boardingTime: '23:15',
        date: '15 Dec 2026',
        accentStart: '#7a4b00',
        accentEnd: '#e0932a'
    }
];

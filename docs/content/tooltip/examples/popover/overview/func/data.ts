export interface CalendarEvent {
    name: string;
    colorCoding: string;
    color: string;
    start: string;
}

export interface DayEvents {
    title: string;
    events: CalendarEvent[];
    url?: string;
}

export const eventData: Record<string, DayEvents> = {
    '2021-12-10': {
        title: 'Tech Conference',
        events: [
            { name: 'Registration', colorCoding: '#484D6D', color: '#fff', start: '9:30 AM' },
            { name: 'Keynote', colorCoding: '#ff6978', color: '#fff', start: '10:00 AM' },
            { name: 'First talk', colorCoding: '#fffcf9', color: '#000', start: '11:00 AM' },
            { name: 'Second talk', colorCoding: '#b1ede8', color: '#000', start: '12:00 PM' },
            { name: 'Lunch break', colorCoding: '#6d435a', color: '#fff', start: '1:00 PM' },
            { name: 'Third talk', colorCoding: '#ff6978', color: '#fff', start: '2:00 PM' }
        ]
    },
    '2021-12-21': {
        title: 'Talks That Inspire',
        events: [
            { name: 'Opening', colorCoding: '#f7f7f2', color: '#000', start: '10:00 AM' },
            { name: 'Lecture', colorCoding: '#e4e6c3', color: '#000', start: '10:30 AM' },
            { name: 'Workshop', colorCoding: '#899878', color: '#fff', start: '11:30 AM' }
        ],
        url: 'https://www.telerik.com/kendo-react-ui'
    }
};

/** Days that display a conference dot indicator. */
export const conferenceDays = ['2021-12-10', '2021-12-21'];

import { DataItem } from '@progress/kendo-react-scheduler';

export const displayDate = new Date('2026-11-02T00:00:00.000Z');

export const data: DataItem[] = [
    {
        id: 1,
        title: 'Team check-in',
        start: new Date('2026-11-02T09:00:00.000Z'),
        end: new Date('2026-11-02T09:30:00.000Z'),
        description: 'Daily progress and planning.',
        recurrenceRule: 'FREQ=DAILY;COUNT=5',
        recurrenceExceptions: [new Date('2026-11-04T09:00:00.000Z')]
    },
    {
        id: 2,
        title: 'Team check-in (rescheduled)',
        start: new Date('2026-11-04T10:00:00.000Z'),
        end: new Date('2026-11-04T10:30:00.000Z'),
        description: 'Moved one hour later for the customer call.',
        recurrenceId: 1
    },
    {
        id: 3,
        title: 'Planning workshop',
        start: new Date('2026-11-03T13:00:00.000Z'),
        end: new Date('2026-11-03T14:00:00.000Z'),
        description: 'Set priorities and make this a recurring workshop if needed.'
    }
];

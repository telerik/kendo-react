import * as React from 'react';

import { Scheduler, MonthView, DayView, DataItem } from '@progress/kendo-react-scheduler';

const data: DataItem[] = [
    {
        id: 1,
        title: 'Team check-in',
        start: new Date('2026-11-02T09:00:00.000Z'),
        end: new Date('2026-11-02T09:30:00.000Z'),
        description: 'Daily progress and planning.',
        recurrenceRule: 'FREQ=DAILY;COUNT=5'
    },
    {
        id: 2,
        title: 'Design review',
        start: new Date('2026-11-02T10:00:00.000Z'),
        end: new Date('2026-11-02T11:00:00.000Z'),
        description: 'Review the booking experience.'
    },
    {
        id: 3,
        title: 'Customer interview',
        start: new Date('2026-11-02T13:00:00.000Z'),
        end: new Date('2026-11-02T14:00:00.000Z'),
        description: 'Collect feedback from the pilot team.'
    },
    {
        id: 4,
        title: 'Release planning',
        start: new Date('2026-11-02T15:00:00.000Z'),
        end: new Date('2026-11-02T16:00:00.000Z'),
        description: 'Agree on the release scope and timeline.'
    }
];

const App = () => {
    return (
        <Scheduler data={data} defaultDate={new Date('2026-11-02T00:00:00.000Z')} height={560}>
            <MonthView itemsPerSlot={2} selectedDateFormat="{0:M}" selectedShortDateFormat="{0:M}" />
            <DayView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
        </Scheduler>
    );
};

export default App;

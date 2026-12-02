import * as React from 'react';
import { Scheduler, DayView, WeekView, WorkWeekView, DataItem } from '@progress/kendo-react-scheduler';

const data: DataItem[] = [
    {
        id: 1,
        title: 'Overnight deployment',
        start: new Date(2026, 10, 2, 20),
        end: new Date(2026, 10, 3, 2),
        isAllDay: false,
        description: 'Deploy and monitor the new release overnight.'
    },
    {
        id: 2,
        title: 'Product conference',
        start: new Date(2026, 10, 3, 9),
        end: new Date(2026, 10, 5, 16),
        isAllDay: false,
        description: 'Three days of talks and customer workshops.'
    },
    {
        id: 3,
        title: 'Company volunteering day',
        start: new Date(2026, 10, 4),
        end: new Date(2026, 10, 5),
        isAllDay: true
    },
    {
        id: 4,
        title: 'Release retrospective',
        start: new Date(2026, 10, 6, 10),
        end: new Date(2026, 10, 6, 11),
        isAllDay: false
    },
    {
        id: 5,
        title: 'Customer roadshow',
        start: new Date(2026, 10, 6, 14),
        end: new Date(2026, 10, 11, 17),
        isAllDay: false,
        description: 'Customer visits continue into the following week.'
    }
];

const App = () => (
    <Scheduler
        data={data}
        defaultDate={new Date(2026, 10, 2)}
        defaultView="work-week"
        height={560}
    >
        <WorkWeekView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
        <WeekView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
        <DayView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
    </Scheduler>
);

export default App;

import * as React from 'react';
import { guid } from '@progress/kendo-react-common';
import {
    Scheduler,
    DayView,
    WeekView,
    MonthView,
    DataItem,
    SchedulerDataChangeEvent
} from '@progress/kendo-react-scheduler';

const initialData: DataItem[] = [
    {
        id: 1,
        title: 'Product planning',
        start: new Date('2026-11-02T09:00:00.000Z'),
        end: new Date('2026-11-02T10:00:00.000Z'),
        description: 'Agree on the priorities for the next release.'
    },
    {
        id: 2,
        title: 'Design review',
        start: new Date('2026-11-02T11:00:00.000Z'),
        end: new Date('2026-11-02T12:00:00.000Z'),
        description: 'Review the updated booking experience.'
    },
    {
        id: 3,
        title: 'Customer check-in',
        start: new Date('2026-11-03T10:00:00.000Z'),
        end: new Date('2026-11-03T10:30:00.000Z'),
        description: 'Discuss feedback from the pilot team.'
    }
];

const App = () => {
    const [data, setData] = React.useState(initialData);

    const handleDataChange = ({ created, updated, deleted }: SchedulerDataChangeEvent) => {
        setData((currentData) =>
            currentData
                .filter((item) => !deleted.some((current) => current.id === item.id))
                .map((item) => updated.find((current) => current.id === item.id) || item)
                .concat(created.map((item) => ({ ...item, id: guid() })))
        );
    };

    return (
        <Scheduler
            data={data}
            onDataChange={handleDataChange}
            editable={true}
            defaultDate={new Date('2026-11-02T00:00:00.000Z')}
            height={560}
        >
            <DayView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
            <WeekView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
            <MonthView />
        </Scheduler>
    );
};

export default App;

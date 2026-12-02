import * as React from 'react';
import { guid } from '@progress/kendo-react-common';
import { Scheduler, DayView, WeekView, DataItem, SchedulerDataChangeEvent } from '@progress/kendo-react-scheduler';

const initialData: DataItem[] = [
    {
        id: 1,
        title: 'Team check-in',
        start: new Date('2026-11-02T09:00:00.000Z'),
        end: new Date('2026-11-02T09:30:00.000Z'),
        description: 'Share progress, blockers, and plans for the day.',
        recurrenceRule: 'FREQ=DAILY;COUNT=5',
        categoryId: 1
    },
    {
        id: 2,
        title: 'Product design review',
        start: new Date('2026-11-02T11:00:00.000Z'),
        end: new Date('2026-11-02T12:00:00.000Z'),
        description: 'Review the booking flow and agree on the next iteration.',
        categoryId: 2
    },
    {
        id: 3,
        title: 'Customer feedback',
        start: new Date('2026-11-02T14:00:00.000Z'),
        end: new Date('2026-11-02T15:00:00.000Z'),
        description: 'Discuss the pilot results with the customer success team.',
        categoryId: 1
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
            defaultDate={new Date('2026-11-02T00:00:00.000Z')}
            editable={true}
            eventOverview={true}
            height={560}
            resources={[
                {
                    name: 'Categories',
                    field: 'categoryId',
                    valueField: 'id',
                    textField: 'text',
                    colorField: 'color',
                    data: [
                        { id: 1, text: 'Team', color: '#EA0055' },
                        { id: 2, text: 'Product', color: '#8735B2' }
                    ]
                }
            ]}
        >
            <DayView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
            <WeekView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
        </Scheduler>
    );
};

export default App;

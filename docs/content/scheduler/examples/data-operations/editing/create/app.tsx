import * as React from 'react';
import { guid } from '@progress/kendo-react-common';
import { DataItem, DayView, Scheduler, SchedulerDataChangeEvent, WeekView } from '@progress/kendo-react-scheduler';
import { useConfigurator } from '@docs-shared/configurator';

const initialData: DataItem[] = [
    {
        id: 1,
        title: 'Team planning',
        start: new Date(2026, 10, 2, 9),
        end: new Date(2026, 10, 2, 10)
    },
    {
        id: 2,
        title: 'Design review',
        start: new Date(2026, 10, 2, 13),
        end: new Date(2026, 10, 2, 14)
    }
];

const App = () => {
    const [data, setData] = React.useState<DataItem[]>(initialData);
    const { quickCreate } = useConfigurator({
        sections: [
            {
                label: 'Event Creation',
                controls: [{ type: 'switch', name: 'quickCreate', label: 'Quick create', defaultValue: true }]
            }
        ]
    }) as { quickCreate: boolean };

    const handleDataChange = ({ created, updated, deleted }: SchedulerDataChangeEvent) => {
        setData((currentData) =>
            currentData
                .filter((item) => !deleted.some((deletedItem) => deletedItem.id === item.id))
                .map((item) => updated.find((updatedItem) => updatedItem.id === item.id) || item)
                .concat(created.map((item) => ({ ...item, id: guid() })))
        );
    };

    return (
        <Scheduler
            data={data}
            onDataChange={handleDataChange}
            defaultDate={new Date(2026, 10, 2)}
            editable={true}
            quickCreate={quickCreate}
            height={560}
        >
            <DayView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
            <WeekView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
        </Scheduler>
    );
};

export default App;

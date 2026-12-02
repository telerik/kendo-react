import * as React from 'react';

import {
    Scheduler,
    DayView,
    WeekView,
    MonthView,
    TimelineView,
    AgendaView,
    SchedulerDataChangeEvent
} from '@progress/kendo-react-scheduler';
import { LocalizationProvider, loadMessages } from '@progress/kendo-react-intl';

import { employees, events as sampleEvents, displayDate, OverviewEvent } from './data';
import './styles.css';

loadMessages(
    {
        scheduler: {
            editorEventDescription: 'Add Description',
            editorEventAllDay: 'All Day Event',
            editorTimezoneButton: 'Time Zone'
        }
    },
    'en-scheduler'
);

const resources = [
    {
        name: 'Employees',
        data: employees,
        field: 'employeeId',
        valueField: 'value',
        textField: 'text',
        colorField: 'color'
    }
];

const App = () => {
    const [data, setData] = React.useState<OverviewEvent[]>(sampleEvents);

    const handleDataChange = React.useCallback(({ created, updated, deleted }: SchedulerDataChangeEvent) => {
        setData((old) => {
            const nextId = old.reduce((max, item) => Math.max(max, item.id), 0) + 1;

            return old
                .filter((item) => deleted.find((current) => current.id === item.id) === undefined)
                .map((item) => updated.find((current) => current.id === item.id) || item)
                .concat(created.map((item, index) => ({ ...item, id: nextId + index })));
        });
    }, []);

    return (
        <LocalizationProvider language="en-scheduler">
            <Scheduler
                data={data}
                onDataChange={handleDataChange}
                defaultDate={displayDate}
                editable={true}
                group={{ resources: ['Employees'], orientation: 'horizontal' }}
                resources={resources}
            >
                <DayView startTime="08:00" endTime="18:00" workDayStart="08:00" workDayEnd="17:00" />
                <WeekView startTime="08:00" endTime="18:00" workDayStart="08:00" workDayEnd="17:00" />
                <MonthView />
                <AgendaView />
                <TimelineView startTime="08:00" endTime="18:00" workDayStart="08:00" workDayEnd="17:00" />
            </Scheduler>
        </LocalizationProvider>
    );
};

export default App;

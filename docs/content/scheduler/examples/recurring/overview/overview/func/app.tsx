import * as React from 'react';
import { guid } from '@progress/kendo-react-common';
import {
    Scheduler,
    WorkWeekView,
    MonthView,
    AgendaView,
    SchedulerDataChangeEvent
} from '@progress/kendo-react-scheduler';

import { data, displayDate } from './data';

const App = () => {
    const [events, setEvents] = React.useState(data);

    const handleDataChange = ({ created, updated, deleted }: SchedulerDataChangeEvent) => {
        setEvents((currentData) =>
            currentData
                .filter((item) => !deleted.some((current) => current.id === item.id))
                .map((item) => updated.find((current) => current.id === item.id) || item)
                .concat(created.map((item) => ({ ...item, id: guid() })))
        );
    };

    return (
        <Scheduler
            data={events}
            onDataChange={handleDataChange}
            defaultDate={displayDate}
            defaultView="work-week"
            editable={true}
            height={560}
        >
            <WorkWeekView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
            <MonthView />
            <AgendaView />
        </Scheduler>
    );
};

export default App;

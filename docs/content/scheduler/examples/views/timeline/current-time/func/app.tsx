import * as React from 'react';

import { Scheduler, TimelineView } from '@progress/kendo-react-scheduler';

const today = new Date();
const atTime = (hours: number, minutes = 0) =>
    new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes);

const sampleData = [
    { id: 1, title: 'Team standup', start: atTime(9), end: atTime(9, 30) },
    { id: 2, title: 'Design review', start: atTime(11), end: atTime(12) },
    { id: 3, title: 'Lunch with client', start: atTime(13), end: atTime(14, 30) },
    { id: 4, title: 'Sprint planning', start: atTime(16), end: atTime(17) }
];

const App = () => {
    return (
        <Scheduler data={sampleData} defaultDate={today}>
            <TimelineView showWorkHours={false} title="Default" />
            {/* Disable current time */}
            <TimelineView showWorkHours={false} title="Disabled" name="disabled" currentTimeMarker={false} />
        </Scheduler>
    );
};

export default App;

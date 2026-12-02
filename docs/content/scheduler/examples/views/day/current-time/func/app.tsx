import * as React from 'react';

import { Scheduler, DayView, WeekView } from '@progress/kendo-react-scheduler';

const App = () => {
    return (
        <Scheduler data={[]} defaultDate={new Date()}>
            <DayView showWorkHours={false} />
            {/* Disable current time */}
            <WeekView showWorkHours={false} currentTimeMarker={false} />
        </Scheduler>
    );
};

export default App;

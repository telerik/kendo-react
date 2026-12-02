import * as React from 'react';

import { Scheduler, TimelineView, DayView, WeekView, WorkWeekView, MonthView } from '@progress/kendo-react-scheduler';

import { CustomViewItem } from './custom-view-item';

import { sampleDataWithResources, displayDate } from './sc-events-utc';

const App = () => {
    return (
        <Scheduler
            defaultView={'work-week'}
            defaultDate={displayDate}
            data={sampleDataWithResources}
            height={900}
            viewItem={CustomViewItem}
        >
            <TimelineView />
            <DayView />
            <WeekView />
            <WorkWeekView />
            <MonthView />
        </Scheduler>
    );
};

export default App;

import * as React from 'react';

import { Scheduler, MonthView } from '@progress/kendo-react-scheduler';

import { CustomViewSlot } from './custom-view-slot';

import { sampleDataWithResources, displayDate } from './sc-events-utc';

const App = () => {
    return (
        <Scheduler defaultDate={displayDate} data={sampleDataWithResources} height={750} viewSlot={CustomViewSlot}>
            <MonthView itemsPerSlot={2} />
        </Scheduler>
    );
};

export default App;

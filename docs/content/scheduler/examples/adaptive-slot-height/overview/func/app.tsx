import * as React from 'react';

import { Scheduler, MonthView } from '@progress/kendo-react-scheduler';

import { CustomViewSlot } from './custom-view-slot';
import { CustomViewItem } from './custom-view-item';

import { sampleDataWithResources, displayDate } from './sc-events-utc';

const App = () => {
    return (
        <Scheduler
            defaultDate={displayDate}
            data={sampleDataWithResources}
            height={900}
            viewSlot={CustomViewSlot}
            viewItem={CustomViewItem}
        >
            <MonthView itemsPerSlot={8} />
        </Scheduler>
    );
};

export default App;

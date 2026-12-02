import * as React from 'react';

import { Scheduler, AgendaView } from '@progress/kendo-react-scheduler';
import { sampleDataWithResources, displayDate } from './sc-events-utc';
import './styles.css';

const App = () => {
    return (
        <Scheduler
            data={sampleDataWithResources}
            defaultDate={displayDate}
            group={{
                resources: ['Rooms', 'Persons'],
                orientation: 'horizontal'
            }}
            resources={[
                {
                    name: 'Rooms',
                    data: [
                        { text: 'Meeting Room 101', value: 1, color: '#8735B2' },
                        { text: 'Meeting Room 201', value: 2, color: '#5B4BC4' }
                    ],
                    field: 'roomId',
                    valueField: 'value',
                    textField: 'text',
                    colorField: 'color'
                },
                {
                    name: 'Persons',
                    data: [
                        { text: 'Peter', value: 1, color: '#EA0055' },
                        { text: 'Alex', value: 2, color: '#00765D' }
                    ],
                    field: 'personId',
                    valueField: 'value',
                    textField: 'text',
                    colorField: 'color'
                }
            ]}
        >
            <AgendaView title="Compact View" />
        </Scheduler>
    );
};

export default App;

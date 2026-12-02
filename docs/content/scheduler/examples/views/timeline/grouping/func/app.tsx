import * as React from 'react';

import { Scheduler, TimelineView } from '@progress/kendo-react-scheduler';
import { Label } from '@progress/kendo-react-labels';
import { sampleDataWithResources, displayDate } from './sc-events-utc';
import { RadioButton, RadioButtonChangeEvent } from '@progress/kendo-react-inputs';

type Orientation = 'horizontal' | 'vertical';

const App = () => {
    const [orientation, setOrientation] = React.useState<Orientation>('horizontal');

    const handleOrientationChange = React.useCallback(
        (event: RadioButtonChangeEvent) => {
            setOrientation(event.value);
        },
        [setOrientation]
    );

    return (
        <div>
            <div className="example-config">
                <RadioButton
                    value="horizontal"
                    checked={orientation === 'horizontal'}
                    onChange={handleOrientationChange}
                    label="Horizontal"
                />
                <br />
                <RadioButton
                    value="vertical"
                    checked={orientation === 'vertical'}
                    onChange={handleOrientationChange}
                    label="Vertical"
                />
            </div>
            <Scheduler
                data={sampleDataWithResources}
                defaultDate={displayDate}
                group={{
                    resources: ['Rooms', 'Persons'],
                    orientation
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
                <TimelineView
                    title="Hour-By-Hour"
                    columnWidth={100}
                    slotDuration={120}
                    slotDivisions={1}
                    numberOfDays={2}
                    workDayStart={'08:00'}
                    workDayEnd={'18:00'}
                />
            </Scheduler>
        </div>
    );
};

export default App;

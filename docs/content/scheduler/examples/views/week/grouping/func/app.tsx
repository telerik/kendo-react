import * as React from 'react';

import { Scheduler, WorkWeekView, WeekView } from '@progress/kendo-react-scheduler';
import { Day } from '@progress/kendo-date-math';
import { Label } from '@progress/kendo-react-labels';
import { sampleDataWithResources, displayDate } from './sc-events-utc';
import { RadioButton, RadioButtonChangeEvent } from '@progress/kendo-react-inputs';
import './styles.css';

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
                className={orientation === 'horizontal' ? 'grouped-horizontal' : undefined}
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
                <WorkWeekView title="Work Week" workWeekStart={Day.Monday} workWeekEnd={Day.Wednesday} />
                <WeekView title="Full Week" workWeekStart={Day.Monday} workWeekEnd={Day.Wednesday} />
            </Scheduler>
        </div>
    );
};

export default App;

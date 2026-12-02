import * as React from 'react';
import { SegmentedControl, SegmentedControlProps } from '@progress/kendo-react-buttons';

const items = [
    { value: 'day', text: 'Day' },
    { value: 'week', text: 'Week' },
    { value: 'month', text: 'Month' }
];

const roundedOptions: Array<NonNullable<SegmentedControlProps['rounded']>> = [
    'none',
    'small',
    'medium',
    'large',
    'full'
];

const App = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {roundedOptions.map((rounded) => (
                <div key={rounded}>
                    <p style={{ marginBottom: '8px' }}>{rounded}</p>
                    <SegmentedControl rounded={rounded} items={items} defaultValue="day" />
                </div>
            ))}
        </div>
    );
};

export default App;

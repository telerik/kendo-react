import * as React from 'react';

import { Chip } from '@progress/kendo-react-buttons';

const App = () => {
    const [times, setTimes] = React.useState(['7:00', '12:30', '18:00', '22:30']);

    const removeTime = (time: string) => {
        setTimes((current) => current.filter((item) => item !== time));
    };

    return (
        <div>
            <p>Custom Content</p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {times.map((time) => (
                    <Chip key={time} removable={true} onRemove={() => removeTime(time)}>
                        <span style={{ color: 'var(--kendo-color-primary)', fontWeight: 'bold' }}>{time}</span>
                    </Chip>
                ))}
            </div>
        </div>
    );
};

export default App;

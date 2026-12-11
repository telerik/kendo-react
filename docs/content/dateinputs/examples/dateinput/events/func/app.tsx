import * as React from 'react';
import { DateInput, DateInputChangeEvent } from '@progress/kendo-react-dateinputs';
import { EventLog } from '@docs-shared/EventLog';

const App = () => {
    const [value, setValue] = React.useState<Date | null>(new Date());
    const [events, setEvents] = React.useState<string[]>([]);
    const log = (text: string) => setEvents((prev) => [text, ...prev]);

    const handleChange = (event: DateInputChangeEvent) => {
        setValue(event.value);
        log('change: ' + event.value);
    };

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <DateInput value={value} onChange={handleChange} style={{ width: 200 }} />
        </EventLog>
    );
};

export default App;

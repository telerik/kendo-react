import * as React from 'react';
import { TimePicker, TimePickerChangeEvent } from '@progress/kendo-react-dateinputs';
import { EventLog } from '@docs-shared/EventLog';

const App = () => {
    const [value, setValue] = React.useState<Date | null>(new Date());
    const [events, setEvents] = React.useState<string[]>([]);
    const log = (text: string) => setEvents((prev) => [text, ...prev]);

    const handleChange = (event: TimePickerChangeEvent) => {
        setValue(event.target.value);
        log('change: ' + event.target.value);
    };

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <p>Select time:</p>
            <TimePicker onChange={handleChange} value={value} width={300} />
        </EventLog>
    );
};

export default App;

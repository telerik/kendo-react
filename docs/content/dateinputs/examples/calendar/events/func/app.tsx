import * as React from 'react';
import { Calendar, CalendarChangeEvent } from '@progress/kendo-react-dateinputs';
import { EventLog } from '@docs-shared/EventLog';

const App = () => {
    const [value, setValue] = React.useState<Date | null>(new Date());
    const [events, setEvents] = React.useState<string[]>([]);
    const log = (text: string) => setEvents((prev) => [text, ...prev]);

    const handleChange = (event: CalendarChangeEvent) => {
        setValue(event.value);
        log('change: ' + event.value);
    };

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <Calendar
                value={value}
                onChange={handleChange}
                onFocus={() => log('focus')}
                onBlur={() => log('blur')}
            />
        </EventLog>
    );
};

export default App;

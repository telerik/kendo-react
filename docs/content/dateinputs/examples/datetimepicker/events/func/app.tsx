import * as React from 'react';
import {
    DateTimePicker,
    DateTimePickerChangeEvent,
    DateTimePickerCloseEvent,
    DateTimePickerOpenEvent
} from '@progress/kendo-react-dateinputs';
import { useAsyncFocusBlur } from '@progress/kendo-react-common';
import { EventLog } from '@docs-shared/EventLog';

const App = () => {
    const [value, setValue] = React.useState<Date | null>(new Date());
    const [events, setEvents] = React.useState<string[]>([]);
    const log = (text: string) => setEvents((prev) => [text, ...prev]);

    const handleChange = (event: DateTimePickerChangeEvent) => {
        setValue(event.target.value);
        log('change: ' + event.target.value);
    };
    const handleClose = (event: DateTimePickerCloseEvent) => log('close');
    const handleOpen = (event: DateTimePickerOpenEvent) => log('open');
    const { onFocus, onBlur } = useAsyncFocusBlur({
        onFocus: () => log('focus'),
        onBlur: () => log('blur')
    });

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <DateTimePicker
                onChange={handleChange}
                onFocus={onFocus}
                onBlur={onBlur}
                onClose={handleClose}
                onOpen={handleOpen}
                value={value}
                style={{ width: 300 }}
            />
        </EventLog>
    );
};

export default App;

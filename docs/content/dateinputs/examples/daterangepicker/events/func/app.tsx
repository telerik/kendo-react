import * as React from 'react';
import {
    DateRangePicker,
    DateRangePickerChangeEvent,
    DateRangePickerCloseEvent,
    DateRangePickerOpenEvent
} from '@progress/kendo-react-dateinputs';
import { useAsyncFocusBlur } from '@progress/kendo-react-common';
import { EventLog } from '@docs-shared/EventLog';

const formatDate = (date: Date | null) => (date ? date.toLocaleDateString() : '');

const App = () => {
    const [value, setValue] = React.useState<DateRangePickerChangeEvent['value']>({
        start: null,
        end: null
    });
    const [events, setEvents] = React.useState<string[]>([]);
    const log = (text: string) => setEvents((prev) => [text, ...prev]);

    const handleChange = (event: DateRangePickerChangeEvent) => {
        setValue(event.value);
        log(`change: ${formatDate(event.value.start)} - ${formatDate(event.value.end)}`);
    };
    const handleClose = (event: DateRangePickerCloseEvent) => log('close');
    const handleOpen = (event: DateRangePickerOpenEvent) => log('open');
    const { onFocus, onBlur } = useAsyncFocusBlur({
        onFocus: () => log('focus'),
        onBlur: () => log('blur')
    });

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <div style={{ alignSelf: 'flex-start' }}>
                <DateRangePicker
                    onChange={handleChange}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    onClose={handleClose}
                    onOpen={handleOpen}
                    value={value}
                    style={{ width: 300 }}
                />
            </div>
        </EventLog>
    );
};

export default App;

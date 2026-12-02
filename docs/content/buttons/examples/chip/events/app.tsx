import * as React from 'react';
import { Chip } from '@progress/kendo-react-buttons';
import { EventLog } from '@docs-shared/EventLog';

const App = () => {
    const [events, setEvents] = React.useState<string[]>([]);
    const [selected, setSelected] = React.useState(false);

    const log = (event: string) => setEvents((previousEvents) => [event, ...previousEvents]);

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <Chip
                text="Maria Shore"
                value="maria-shore"
                tabIndex={0}
                removable
                selected={selected}
                onClick={() => {
                    setSelected((previousSelected) => !previousSelected);
                    log('click');
                }}
                onFocus={() => log('focus')}
                onBlur={() => log('blur')}
                onKeyDown={(event) => log(`keydown: ${event.syntheticEvent.key}`)}
                onRemove={() => log('remove')}
            />
        </EventLog>
    );
};

export default App;

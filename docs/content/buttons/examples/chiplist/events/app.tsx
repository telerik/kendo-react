import * as React from 'react';
import { ChipList, Chip, ChipListChangeEvent, ChipListDataChangeEvent, ChipProps } from '@progress/kendo-react-buttons';
import { mapMarkerTargetIcon } from '@progress/kendo-svg-icons';
import { EventLog } from '@docs-shared/EventLog';

const fruitsData = [
    { text: 'Apple', value: 'apple' },
    { text: 'Strawberry', value: 'strawberry' },
    { text: 'Banana', value: 'banana' },
    { text: 'Kiwi', value: 'kiwi' }
];

const App = () => {
    const [events, setEvents] = React.useState<string[]>([]);
    const [fruits, setFruits] = React.useState(fruitsData);

    const log = (event: string) => setEvents((previousEvents) => [event, ...previousEvents]);

    const handleChange = (event: ChipListChangeEvent) => {
        log(`change: selected values=${event.value}`);
    };

    const handleDataChange = (event: ChipListDataChangeEvent) => {
        setFruits(event.value);
        log(`datachange: remaining items=${event.value.length}`);
    };

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <ChipList
                data={fruits}
                selection="multiple"
                ariaLabel="Fruit selection"
                onChange={handleChange}
                onDataChange={handleDataChange}
                chip={(props: ChipProps) => <Chip {...props} removable svgIcon={mapMarkerTargetIcon} />}
            />
        </EventLog>
    );
};

export default App;

import * as React from 'react';
import {
    Button,
    FloatingToolbar,
    FloatingToolbarDragEndEvent,
    FloatingToolbarDragStartEvent,
    FloatingToolbarMoveEvent
} from '@progress/kendo-react-buttons';
import { arrowsMoveIcon, cutIcon, shapesIcon, textboxIcon } from '@progress/kendo-svg-icons';
import { EventLog } from '@docs-shared/EventLog';
import './styles.css';

const App = () => {
    const [events, setEvents] = React.useState<string[]>([]);

    const appendEvent = (event: string) => {
        setEvents((current) => [event, ...current].slice(0, 8));
    };

    const handleDragStart = (event: FloatingToolbarDragStartEvent) => {
        appendEvent(`dragStart: ${event.drag ? 'pointer' : 'keyboard'}`);
    };

    const handleMove = (event: FloatingToolbarMoveEvent) => {
        appendEvent(`move: top ${Math.round(event.top)}px, left ${Math.round(event.left)}px`);
    };

    const handleDragEnd = (event: FloatingToolbarDragEndEvent) => {
        appendEvent(`dragEnd: ${event.drag ? 'pointer' : 'keyboard'}`);
    };

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <FloatingToolbar
                className="events-toolbar"
                width={260}
                draggable={true}
                overflow="scroll"
                containerAlign={{ horizontal: 'center', vertical: 'center' }}
                margin={{ horizontal: 0, vertical: 48 }}
                ariaLabel="Drawing tools"
                onDragStart={handleDragStart}
                onMove={handleMove}
                onDragEnd={handleDragEnd}
                onResize={(event) => appendEvent(`resize: ${event.offsetWidth}px wide, ${event.offsetHeight}px high`)}
            >
                <Button svgIcon={arrowsMoveIcon} title="Move" />
                <Button svgIcon={shapesIcon} title="Shapes" />
                <Button svgIcon={textboxIcon} title="Text" />
                <Button svgIcon={cutIcon} title="Cut" />
            </FloatingToolbar>
        </EventLog>
    );
};

export default App;

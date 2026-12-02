import * as React from 'react';
import {
    Button,
    FloatingToolbar,
    FloatingToolbarDragEndEvent,
    FloatingToolbarMoveEvent
} from '@progress/kendo-react-buttons';
import './styles.css';

const App = () => {
    const [position, setPosition] = React.useState('not yet moved');
    const [dragEndPosition, setDragEndPosition] = React.useState('not yet moved');

    const handleMove = (event: FloatingToolbarMoveEvent) => {
        setPosition(`top: ${Math.round(event.top)}px, left: ${Math.round(event.left)}px`);
    };

    const handleDragEnd = (event: FloatingToolbarDragEndEvent) => {
        setDragEndPosition(`top: ${Math.round(event.top)}px, left: ${Math.round(event.left)}px`);
    };

    return (
        <div className="drag-demo">
            <p className="drag-status">
                Current position&mdash;{position}
                <br />
                Last drag ended at&mdash;{dragEndPosition}
            </p>
            <FloatingToolbar
                containerAlign={{ horizontal: 'center', vertical: 'center' }}
                draggable={true}
                ariaLabel="Text formatting tools"
                onMove={handleMove}
                onDragEnd={handleDragEnd}
            >
                <Button>Bold</Button>
                <Button>Italic</Button>
                <Button>Underline</Button>
            </FloatingToolbar>
        </div>
    );
};

export default App;

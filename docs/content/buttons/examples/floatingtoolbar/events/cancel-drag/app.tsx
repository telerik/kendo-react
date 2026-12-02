import * as React from 'react';
import { Button, FloatingToolbar } from '@progress/kendo-react-buttons';
import './styles.css';

const App = () => {
    const [canReposition, setCanReposition] = React.useState(true);

    return (
        <div className="cancel-drag-demo">
            <Button onClick={() => setCanReposition((current) => !current)}>{canReposition ? 'Lock' : 'Unlock'}</Button>
            <FloatingToolbar
                containerAlign={{ horizontal: 'center', vertical: 'center' }}
                draggable={true}
                ariaLabel="Text formatting tools"
                onDragStart={(event) => {
                    if (!canReposition) {
                        event.preventDefault();
                    }
                }}
            >
                <Button togglable={true}>Bold</Button>
                <Button togglable={true}>Italic</Button>
                <Button togglable={true}>Underline</Button>
                <Button togglable={true}>Strikethrough</Button>
            </FloatingToolbar>
        </div>
    );
};

export default App;

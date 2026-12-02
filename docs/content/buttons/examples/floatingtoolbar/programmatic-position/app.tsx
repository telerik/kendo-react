import * as React from 'react';
import { Button, FloatingToolbar, type FloatingToolbarHandle } from '@progress/kendo-react-buttons';
import './styles.css';

const App = () => {
    const floatingToolbarRef = React.useRef<FloatingToolbarHandle>(null);

    const moveToolbar = () => {
        floatingToolbarRef.current?.setPosition({ top: 140, left: 120 });
    };

    return (
        <div className="programmatic-position-demo">
            <Button onClick={moveToolbar}>Move toolbar</Button>
            <FloatingToolbar
                ref={floatingToolbarRef}
                containerAlign={{ horizontal: 'center', vertical: 'center' }}
                ariaLabel="Formatting tools"
            >
                <Button>Bold</Button>
                <Button>Italic</Button>
                <Button>Underline</Button>
                <Button>Strikethrough</Button>
            </FloatingToolbar>
        </div>
    );
};

export default App;

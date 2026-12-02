import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';

import './styles.css';

const App = () => {
    return (
        <div className="example">
            <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
            <div>
                <p>Kendo Font Icon</p>
                <Button icon="calendar">Events</Button>
                <Button icon="calendar" title="Events" />
            </div>
        </div>
    );
};

export default App;

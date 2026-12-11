import * as React from 'react';

import { TimePicker } from '@progress/kendo-react-dateinputs';
import { Label } from '@progress/kendo-react-labels';

const App = () => {
    return (
        <div className="example">
            <Label>
                Select Time
                <br />
                <TimePicker autoSwitchKeys={['Enter', ';', '-']} width={300} />
            </Label>
        </div>
    );
};

export default App;

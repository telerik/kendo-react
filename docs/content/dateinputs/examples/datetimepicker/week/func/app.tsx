import * as React from 'react';

import { DateTimePicker } from '@progress/kendo-react-dateinputs';
import { Label } from '@progress/kendo-react-labels';

const App = () => {
    return (
        <div>
            <Label editorId="date">Select date & time</Label>
            <DateTimePicker id="date" weekNumber={true} defaultShow style={{ width: 300 }} />
        </div>
    );
};
export default App;

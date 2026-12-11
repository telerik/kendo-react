import * as React from 'react';

import { MultiViewCalendar, MultiViewCalendarChangeEvent, SelectionRange } from '@progress/kendo-react-dateinputs';

const App = () => {
    const [value, setValue] = React.useState<Date | Date[] | SelectionRange | null>({
        start: new Date(2010, 10, 10),
        end: new Date(2010, 10, 20)
    });

    const handleChange = (event: MultiViewCalendarChangeEvent) => {
        setValue(event.value);
    };

    return <MultiViewCalendar mode="range" value={value} onChange={handleChange} />;
};

export default App;

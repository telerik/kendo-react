import * as React from 'react';

import { MultiViewCalendar, MultiViewCalendarChangeEvent, SelectionRange } from '@progress/kendo-react-dateinputs';

const App = () => {
    const [value, setValue] = React.useState<Date | Date[] | SelectionRange | null>(new Date(2010, 10, 10));

    const handleChange = (event: MultiViewCalendarChangeEvent) => {
        setValue(event.value);
    };

    return <MultiViewCalendar mode="single" value={value} onChange={handleChange} />;
};

export default App;

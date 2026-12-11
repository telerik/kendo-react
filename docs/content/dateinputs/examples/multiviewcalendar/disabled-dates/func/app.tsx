import * as React from 'react';

import {
    MultiViewCalendar,
    CalendarCell,
    CalendarCellProps,
    MultiViewCalendarChangeEvent
} from '@progress/kendo-react-dateinputs';

const CustomCell = (props: CalendarCellProps) => {
    return <CalendarCell {...props} isDisabled={props.isWeekend} />;
};

const App = () => {
    const [value, setValue] = React.useState<Date | null>(new Date(2026, 9, 6));

    const handleChange = (event: MultiViewCalendarChangeEvent) => {
        const date = event.value as Date;
        const dayOfWeek = date.getDay();

        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
            setValue(date);
        }
    };

    return <MultiViewCalendar cell={CustomCell} value={value} onChange={handleChange} />;
};

export default App;

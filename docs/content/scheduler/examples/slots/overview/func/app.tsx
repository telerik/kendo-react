import * as React from 'react';
import { Scheduler, DayView, WeekView, SchedulerSlot, SchedulerSlotProps } from '@progress/kendo-react-scheduler';

const LUNCH_HOUR = 12;
const displayDate = new Date(2021, 5, 21);

const CustomSlot = (props: SchedulerSlotProps) => (
    <SchedulerSlot
        {...props}
        style={{
            ...props.style,
            backgroundColor:
                !props.isAllDay && props.start.getHours() === LUNCH_HOUR
                    ? 'color-mix(in srgb, #D33F00 12%, var(--kendo-color-app-surface))'
                    : undefined
        }}
    />
);

const App = () => {
    return (
        <Scheduler data={[]} defaultDate={displayDate} slot={CustomSlot}>
            <DayView />
            <WeekView />
        </Scheduler>
    );
};

export default App;

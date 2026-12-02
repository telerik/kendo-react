import * as React from 'react';
import { Scheduler, AgendaView, SchedulerTask, SchedulerTaskProps } from '@progress/kendo-react-scheduler';
import { sampleData, displayDate } from './sc-events-utc';

const CustomTask = (props: SchedulerTaskProps) => {
    return (
        <SchedulerTask
            {...props}
            style={{
                ...props.style,
                backgroundColor: props.isAllDay
                    ? 'color-mix(in srgb, #5B4BC4 18%, var(--kendo-color-app-surface))'
                    : 'color-mix(in srgb, #D33F00 18%, var(--kendo-color-app-surface))',
                color: 'var(--kendo-color-on-app-surface)',
                boxShadow: `inset 3px 0 0 0 ${props.isAllDay ? '#5B4BC4' : '#D33F00'}`,
                paddingInlineStart: 12,
                borderRadius: '8px',
                height: 32
            }}
        />
    );
};

const App = () => {
    return (
        <Scheduler data={sampleData} defaultDate={displayDate}>
            <AgendaView task={CustomTask} />
        </Scheduler>
    );
};

export default App;

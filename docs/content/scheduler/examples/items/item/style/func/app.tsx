import * as React from 'react';
import {
    Scheduler,
    DayView,
    WeekView,
    WorkWeekView,
    MonthView,
    TimelineView,
    SchedulerItem,
    SchedulerItemProps
} from '@progress/kendo-react-scheduler';
import './styles.css';

const sampleData = [
    {
        id: 1,
        title: 'Sprint Retrospective',
        start: new Date(2021, 5, 21, 9, 0),
        end: new Date(2021, 5, 21, 10, 0),
        status: 'default'
    },
    {
        id: 2,
        title: 'Sprint Planning',
        start: new Date(2021, 5, 21, 10, 0),
        end: new Date(2021, 5, 21, 11, 0),
        status: 'important'
    },
    {
        id: 3,
        title: 'Lunch break',
        start: new Date(2021, 5, 21, 12, 0),
        end: new Date(2021, 5, 21, 13, 0),
        status: 'break',
        readonly: true
    },
    {
        id: 4,
        title: 'Offsite Kickoff',
        start: new Date(2021, 5, 21, 13, 0),
        end: new Date(2021, 5, 21, 14, 0),
        status: 'cancelled'
    }
];

const displayDate = new Date(2021, 5, 21);

const ACCENT = '#8735B2';

const styleByStatus: Record<string, React.CSSProperties> = {
    default: {
        backgroundColor: 'color-mix(in srgb, #5B4BC4 18%, var(--kendo-color-app-surface))',
        color: 'var(--kendo-color-on-app-surface)',
        border: '1px solid #5B4BC4',
        boxShadow: 'none'
    },
    important: {
        backgroundColor: ACCENT,
        color: '#FFFFFF',
        border: `1px solid ${ACCENT}`,
        fontWeight: 500,
        boxShadow: 'none'
    },
    break: {
        backgroundColor: 'var(--kendo-color-base)',
        color: 'var(--kendo-color-subtle)',
        border: '1px dashed var(--kendo-color-base-active)'
    },
    cancelled: {
        backgroundColor: 'var(--kendo-color-app-surface)',
        color: ACCENT,
        border: `1px solid ${ACCENT}`,
        boxShadow: 'inset 3px 0 0 0'
    }
};

const CustomItem = (props: SchedulerItemProps) => (
    <SchedulerItem
        {...props}
        className={`${props.className || ''} event-${props.dataItem.status}`}
        style={{ ...props.style, ...styleByStatus[props.dataItem.status] }}
    />
);

const App = () => {
    return (
        <Scheduler data={sampleData} defaultDate={displayDate} item={CustomItem}>
            <DayView />
            <WeekView />
            <WorkWeekView />
            <MonthView />
            <TimelineView />
        </Scheduler>
    );
};

export default App;

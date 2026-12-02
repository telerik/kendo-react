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

const displayDate = new Date(2021, 5, 21);

const sampleData = [
    {
        id: 1,
        title: 'Design Review',
        start: new Date(2021, 5, 21, 9, 0),
        end: new Date(2021, 5, 21, 10, 0),
        category: 'design'
    },
    {
        id: 2,
        title: 'Sprint Retrospective',
        start: new Date(2021, 5, 21, 10, 0),
        end: new Date(2021, 5, 21, 11, 0),
        category: 'retrospective'
    },
    {
        id: 3,
        title: 'Sprint Planning',
        start: new Date(2021, 5, 21, 12, 0),
        end: new Date(2021, 5, 21, 13, 0),
        category: 'planning'
    },
    {
        id: 4,
        title: 'Offsite Kickoff',
        start: new Date(2021, 5, 21, 13, 0),
        end: new Date(2021, 5, 21, 14, 0),
        category: 'offsite'
    }
];

const CustomItem = (props: SchedulerItemProps) => (
    <SchedulerItem {...props} className={`event-${props.dataItem.category}`} />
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

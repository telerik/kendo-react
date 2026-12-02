import * as React from 'react';
import { SegmentedControl } from '@progress/kendo-react-buttons';
import { Card, CardBody, CardHeader, CardSubtitle, CardTitle } from '@progress/kendo-react-layout';
import { calendarDateIcon, calendarIcon, clockIcon } from '@progress/kendo-svg-icons';
import { EventLog } from '@docs-shared/EventLog';

import './styles.css';

const items = [
    { value: 'day', text: 'Day', svgIcon: calendarIcon },
    { value: 'week', text: 'Week', svgIcon: clockIcon },
    { value: 'month', text: 'Month', svgIcon: calendarDateIcon }
];

const views: Record<string, { title: string; description: string; events: { time: string; label: string }[] }> = {
    day: {
        title: 'Daily View',
        description: 'Hourly breakdown of your schedule',
        events: [
            { time: '9:00 AM', label: 'Team standup' },
            { time: '11:00 AM', label: 'Design review' },
            { time: '2:00 PM', label: 'Sprint planning' },
            { time: '4:30 PM', label: 'Code review' }
        ]
    },
    week: {
        title: 'Weekly View',
        description: 'Overview of the current week',
        events: [
            { time: 'Mon', label: '3 meetings scheduled' },
            { time: 'Wed', label: 'Product demo' },
            { time: 'Thu', label: 'Team workshop' },
            { time: 'Fri', label: 'Retrospective' }
        ]
    },
    month: {
        title: 'Monthly View',
        description: 'High-level summary for March',
        events: [
            { time: 'Week 1', label: 'Sprint kickoff' },
            { time: 'Week 2', label: 'Milestone review' },
            { time: 'Week 3', label: 'Release candidate' },
            { time: 'Week 4', label: 'Sprint retrospective' }
        ]
    }
};

const App = () => {
    const [events, setEvents] = React.useState<string[]>([]);
    const [selected, setSelected] = React.useState('week');
    const view = views[selected];

    const handleChange = (value: string) => {
        setSelected(value);
        setEvents((previousEvents) => [`change: selected value=${value}`, ...previousEvents]);
    };

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <div className="segmented-events">
                <SegmentedControl value={selected} items={items} onChange={handleChange} />
                <Card style={{ width: 380 }}>
                    <CardHeader>
                        <CardTitle>{view.title}</CardTitle>
                        <CardSubtitle>{view.description}</CardSubtitle>
                    </CardHeader>
                    <CardBody>
                        <div className="segmented-events-list">
                            {view.events.map((item) => (
                                <div className="segmented-events-row" key={item.label}>
                                    <span className="k-badge k-badge-md k-badge-solid k-badge-solid-info k-rounded-md segmented-events-time">
                                        {item.time}
                                    </span>
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>
            </div>
        </EventLog>
    );
};

export default App;

import * as React from 'react';
import { SegmentedControl } from '@progress/kendo-react-buttons';
import {
    boldIcon,
    italicIcon,
    underlineIcon,
    calendarIcon,
    clockIcon,
    calendarDateIcon
} from '@progress/kendo-svg-icons';

const iconOnlyItems = [
    { value: 'bold', svgIcon: boldIcon, title: 'Bold' },
    { value: 'italic', svgIcon: italicIcon, title: 'Italic' },
    { value: 'underline', svgIcon: underlineIcon, title: 'Underline' }
];

const iconTextItems = [
    { value: 'day', text: 'Day', svgIcon: calendarIcon },
    { value: 'week', text: 'Week', svgIcon: clockIcon },
    { value: 'month', text: 'Month', svgIcon: calendarDateIcon }
];

const textItems = [
    { value: 'option1', text: 'Option 1' },
    { value: 'option2', text: 'Option 2' },
    { value: 'option3', text: 'Option 3' }
];

const App = () => {
    return (
        <div className="k-d-flex k-justify-content-center k-align-items-center" style={{ gap: 40 }}>
            <SegmentedControl items={iconOnlyItems} defaultValue="bold" />
            <SegmentedControl items={iconTextItems} defaultValue="day" />
            <SegmentedControl items={textItems} defaultValue="option1" />
        </div>
    );
};

export default App;

import * as React from 'react';
import { DatePicker, DatePickerChangeEvent } from '@progress/kendo-react-dateinputs';
import './styles.css';

const App = () => {
    const [value, setValue] = React.useState<Date | null>(new Date(2026, 8, 17, 9, 30));

    const handleChange = (event: DatePickerChangeEvent) => {
        setValue(event.value);
    };

    return (
        <div className="timezone-demo">
            <dl className="timezone-demo__summary">
                <div className="timezone-demo__row">
                    <dt>Selected value is:</dt>
                    <dd>{value?.toString() ?? 'No date selected'}</dd>
                </div>
                <div className="timezone-demo__row">
                    <dt>Converted to ISO format:</dt>
                    <dd>{value?.toISOString() ?? 'No date selected'}</dd>
                </div>
            </dl>
            <div className="timezone-demo__picker">
                <DatePicker className="timezone-demo__input" value={value} onChange={handleChange} />
            </div>
        </div>
    );
};

export default App;

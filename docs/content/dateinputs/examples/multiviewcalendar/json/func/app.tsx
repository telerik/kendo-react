import React, { useState } from 'react';
import { MultiViewCalendar } from '@progress/kendo-react-dateinputs';
import { IntlProvider, IntlService } from '@progress/kendo-react-intl';

const App = () => {
    const initialModel = { hireDate: '2025-03-26' };
    const [year, month, day] = initialModel.hireDate.split('-').map(Number);

    const intl = new IntlService('en');

    const [user, setUser] = useState({
        hireDate: new Date(year, month - 1, day)
    });
    const [output, setOutput] = useState(JSON.stringify(initialModel));

    const handleDateChange = (event) => {
        const updatedModel = {
            ...initialModel,
            hireDate: intl.formatDate(event.value, 'yyyy-MM-dd')
        };
        setUser({ hireDate: event.value });
        setOutput(JSON.stringify(updatedModel));
    };

    return (
        <IntlProvider locale="en">
            <div className="example">
                <div className="example-config">
                    <p>Form Model: {JSON.stringify(user)}</p>
                    <p style={{ margin: 0 }}>JSON Model: {output}</p>
                </div>
                <p>Select Date</p>
                <MultiViewCalendar value={user.hireDate} onChange={handleDateChange} />
            </div>
        </IntlProvider>
    );
};

export default App;

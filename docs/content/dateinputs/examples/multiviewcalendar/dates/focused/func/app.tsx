import * as React from 'react';

import { MultiViewCalendar } from '@progress/kendo-react-dateinputs';

const App = () => {
    return <MultiViewCalendar focusedDate={new Date(2010, 10, 10)} />;
};

export default App;

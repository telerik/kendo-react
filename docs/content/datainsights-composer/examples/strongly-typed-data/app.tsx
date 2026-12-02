import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';

const App = () => {
    return (
        <DatAInsightsComposer
            datasets={datasets}
            aiClient={aiClient}
            defaultPrompt="Show the revenue by month and region as a column chart"
        />
    );
};

export default App;

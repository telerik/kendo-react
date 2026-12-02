import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';

const App = () => {
    return (
        <DatAInsightsComposer
            datasets={datasets}
            aiClient={aiClient}
            defaultPrompt="Show the total revenue by region as a pie chart"
        />
    );
};

export default App;

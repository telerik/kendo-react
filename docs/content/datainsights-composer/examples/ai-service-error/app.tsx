import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsComposerAIClient, DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { datasets } from './data';

const aiClient: DatAInsightsComposerAIClient = {
    generateAsync: async () => {
        throw new Error('Simulated AI service failure.');
    },
    refineAsync: async () => {
        throw new Error('Simulated AI service failure.');
    }
};

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);

    return (
        <DatAInsightsComposer
            datasets={datasets}
            datasetId="regional_sales"
            aiClient={aiClient}
            defaultPrompt="Create one column chart showing total revenue by region."
            configs={configs}
            onConfigChange={(event) => setConfigs(event.values)}
            onConfirm={(event) => setConfigs(event.configs)}
            onDiscard={(event) => setConfigs(event.configs)}
            onRemove={() => setConfigs([])}
        />
    );
};

export default App;

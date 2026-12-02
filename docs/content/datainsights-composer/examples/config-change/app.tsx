import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerConfigChangeEvent,
    DatAInsightsConfig
} from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);

    const handleConfigChange = (event: DatAInsightsComposerConfigChangeEvent) => {
        setConfigs(
            event.values.map((config) =>
                config.componentType === 'Grid' ? { ...config, config: { ...config.config, pageSize: 100 } } : config
            )
        );
    };

    return (
        <DatAInsightsComposer
            datasets={datasets}
            aiClient={aiClient}
            configs={configs}
            defaultPrompt="Show all orders in a grid"
            onConfigChange={handleConfigChange}
        />
    );
};

export default App;

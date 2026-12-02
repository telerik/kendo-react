import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import { useConfigurator } from '@docs-shared/configurator';
import type { ConfigSection } from '@docs-shared/configurator';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const sections: ConfigSection[] = [
    {
        label: 'Datasets',
        controls: [
            { type: 'switch', name: 'showDatasetsList', label: 'Dataset chips', defaultValue: true },
            { type: 'switch', name: 'showDatasetsPanel', label: 'Data Source button', defaultValue: true }
        ]
    }
];

const App = () => {
    const [datasetId, setDatasetId] = React.useState<string>();
    const config = useConfigurator({ sections });

    return (
        <div className="di-visibility-demo">
            <DatAInsightsComposer
                datasets={datasets}
                datasetId={datasetId}
                onDatasetResolve={(event) => setDatasetId(event.datasetId)}
                aiClient={aiClient}
                showDatasetsList={config.showDatasetsList ?? true}
                showDatasetsPanel={config.showDatasetsPanel ?? true}
            />
        </div>
    );
};

export default App;

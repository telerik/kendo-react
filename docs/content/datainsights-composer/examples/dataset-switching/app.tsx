import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { useDatasetRows } from './use-dataset-rows';
import './styles.css';

const CONVERSATION = [
    'Show total order amount by territory',
    'Make it a line chart',
    'Now show support tickets by priority',
    'Show it as a grid',
    'What about website sessions per channel?',
    'Back to sales: top sales reps by quota'
];

const withLegendAtBottom = (configs: DatAInsightsConfig[]): DatAInsightsConfig[] =>
    configs.map((config) =>
        config.componentType === 'Chart'
            ? {
                  ...config,
                  config: {
                      ...config.config,
                      legend: { visible: true, ...config.config.legend, position: 'Bottom' }
                  }
              }
            : config
    );

const App = () => {
    const { datasets, load, ensureLoaded } = useDatasetRows();
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);
    const [datasetId, setDatasetId] = React.useState<string>();

    return (
        <div className="di-stack">
            <div>
                <h2>Try this conversation</h2>
                <p className="di-hint">
                    Submit the prompts in order. The first one binds a dataset. Each follow-up either refines the result
                    or moves to the dataset it is about. The rows of a dataset that is not loaded yet arrive after a
                    short delay.
                </p>
                <ol className="di-conversation">
                    {CONVERSATION.map((prompt) => (
                        <li key={prompt}>
                            <code>{prompt}</code>
                        </li>
                    ))}
                </ol>
            </div>

            <DatAInsightsComposer
                datasets={datasets}
                datasetId={datasetId}
                onDatasetResolve={(event) => {
                    void load(event.datasetId);
                    setDatasetId(event.datasetId);
                }}
                aiClient={aiClient}
                configs={configs}
                onConfigChange={(event) => {
                    setConfigs(withLegendAtBottom(event.values));
                    ensureLoaded(event.values.map((config) => config.datasetId ?? datasetId));
                }}
                onConfirm={(event) => {
                    setConfigs(event.configs);
                    setDatasetId(event.datasetId);
                }}
                onDiscard={(event) => setConfigs(event.configs)}
                onRemove={() => {
                    setConfigs([]);
                    setDatasetId(undefined);
                }}
            />
        </div>
    );
};

export default App;

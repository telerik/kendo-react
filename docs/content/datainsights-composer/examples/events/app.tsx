import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    ChartDatAInsightsConfig,
    DatAInsightsComposerConfigChangeEvent,
    DatAInsightsComposerDataProcessEvent,
    DatAInsightsComposerDatasetResolveEvent,
    DatAInsightsComposerDiscardEvent,
    DatAInsightsComposerErrorEvent,
    DatAInsightsComposerHistoryItem,
    DatAInsightsComposerHistoryItemCreateEvent,
    DatAInsightsComposerHistoryItemRestoreEvent,
    DatAInsightsComposerPromptCancelEvent,
    DatAInsightsComposerPromptChangeEvent,
    DatAInsightsComposerPromptSubmitEvent,
    DatAInsightsComposerRemoveEvent,
    DatAInsightsComposerConfirmEvent,
    DatAInsightsComposerStateChangeEvent,
    DatAInsightsConfig
} from '@progress/kendo-react-datainsights-composer';
import { EventLog } from '@docs-shared/EventLog';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const INITIAL_DATASET_ID = 'monthly-sales';

const initialChartConfig: ChartDatAInsightsConfig = {
    componentType: 'Chart',
    datasetId: INITIAL_DATASET_ID,
    title: 'Total Revenue by Region',
    config: {
        chartType: 'Column',
        categoryField: 'region',
        series: [{ name: 'Revenue', valueField: 'revenue' }],
        dataset: { aggregates: [{ field: 'revenue', aggregate: 'Sum' }] }
    }
};

const initialConfigs: DatAInsightsConfig[] = [initialChartConfig];

const initialHistoryItem: DatAInsightsComposerHistoryItem = {
    id: 'events-initial-report',
    configs: initialConfigs,
    prompt: 'Show the total sales revenue by region as a column chart',
    createdAt: new Date()
};

const App = () => {
    const [events, setEvents] = React.useState<string[]>([]);
    const [datasetId, setDatasetId] = React.useState<string | undefined>(INITIAL_DATASET_ID);
    const lastPromptChange = React.useRef('');

    const log = (name: string, details: string) => setEvents((previous) => [`${name}: ${details}`, ...previous]);

    const handlePromptChange = (event: DatAInsightsComposerPromptChangeEvent) => {
        // Logs only the first keystroke of a new prompt, so the log stays readable.
        if (!lastPromptChange.current) {
            log('onPromptChange', `"${event.value}"`);
        }
        lastPromptChange.current = event.value;
    };

    const handlePromptSubmit = (event: DatAInsightsComposerPromptSubmitEvent) => {
        lastPromptChange.current = '';
        log('onPromptSubmit', `"${event.prompt}", isRefine: ${event.isRefine}, hasDataset: ${event.hasDataset}`);
    };

    const handleDatasetResolve = (event: DatAInsightsComposerDatasetResolveEvent) => {
        setDatasetId(event.datasetId);
        log('onDatasetResolve', `datasetId: ${event.datasetId}`);
    };

    const handleConfigChange = (event: DatAInsightsComposerConfigChangeEvent) =>
        log('onConfigChange', `origin: ${event.origin}, ${event.values.length} configuration(s)`);

    const handleDataProcess = (event: DatAInsightsComposerDataProcessEvent) => {
        log('onDataProcess', `${event.componentType}, ${event.dataset.data?.length ?? 0} rows`);

        return undefined;
    };

    const handleHistoryItemCreate = (event: DatAInsightsComposerHistoryItemCreateEvent) =>
        log('onHistoryItemCreate', `"${event.item.prompt}", ${event.history.items.length} item(s) in the History`);

    const handleHistoryItemRestore = (event: DatAInsightsComposerHistoryItemRestoreEvent) =>
        log('onHistoryItemRestore', `"${event.item.prompt}"`);

    const handleConfirm = (event: DatAInsightsComposerConfirmEvent) =>
        log('onConfirm', `${event.configs.length} configuration(s), historyId: ${event.historyId}`);

    const handleDiscard = (event: DatAInsightsComposerDiscardEvent) =>
        log('onDiscard', `${event.configs.length} configuration(s) restored`);

    const handleRemove = (event: DatAInsightsComposerRemoveEvent) => {
        // Clears the active dataset, so the next prompt resolves one again.
        setDatasetId(undefined);
        log('onRemove', `${event.componentType} from ${event.dataset?.id}`);
    };

    const handlePromptCancel = (event: DatAInsightsComposerPromptCancelEvent) =>
        log('onPromptCancel', `operation: ${event.operation}, "${event.prompt}"`);

    const handleError = (event: DatAInsightsComposerErrorEvent) => log('onError', `operation: ${event.operation}`);

    const handleStateChange = (event: DatAInsightsComposerStateChangeEvent) =>
        log('onStateChange', `${event.previousState} -> ${event.state}`);

    return (
        <div className="di-events-demo">
            <EventLog events={events} onClear={() => setEvents([])}>
                <div style={{ width: '100%' }}>
                    <DatAInsightsComposer
                        datasets={datasets}
                        datasetId={datasetId}
                        aiClient={aiClient}
                        defaultConfigs={initialConfigs}
                        defaultEditing={true}
                        initialHistory={{ items: [initialHistoryItem] }}
                        initialCurrentHistoryId={initialHistoryItem.id}
                        defaultPrompt="Show the monthly sales revenue by region as a column chart"
                        onPromptChange={handlePromptChange}
                        onPromptSubmit={handlePromptSubmit}
                        onDatasetResolve={handleDatasetResolve}
                        onConfigChange={handleConfigChange}
                        onDataProcess={handleDataProcess}
                        onHistoryItemCreate={handleHistoryItemCreate}
                        onHistoryItemRestore={handleHistoryItemRestore}
                        onConfirm={handleConfirm}
                        onDiscard={handleDiscard}
                        onRemove={handleRemove}
                        onPromptCancel={handlePromptCancel}
                        onError={handleError}
                        onStateChange={handleStateChange}
                    />
                </div>
            </EventLog>
        </div>
    );
};

export default App;

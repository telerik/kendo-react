import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { checkIcon } from '@progress/kendo-svg-icons';
import { createDefaultAIClient, DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    ChartDatAInsightsConfig,
    DatAInsightsConfig,
    DatAInsightsComposerAITransport,
    DatasetDescriptor,
    FieldDescriptor,
    DatAInsightsComposerHistoryItem
} from '@progress/kendo-react-datainsights-composer';
import { createTelemetrySender } from './telemetry';
import customerOrders from './customer_orders.json';
import salesPerformance from './sales_performance.json';
import inventoryLevels from './inventory_levels.json';
import './styles.css';

const DEFAULT_DATAINSIGHTS_COMPLETION_URL = 'https://demos.telerik.com/service/v2/ai/datainsightscomposer/completion';

const suggestions = [
    'Compare revenue, target and profit by month, Feb-Jun 2026, as clustered columns.',
    'Which products need reordering, and how many days of supply do they have left?',
    'How has monthly revenue trended over time?'
];

const INITIAL_DATASET_ID = 'sales_performance';

const initialChartConfig: ChartDatAInsightsConfig = {
    componentType: 'Chart',
    datasetId: INITIAL_DATASET_ID,
    title: 'Revenue, Target, and Profit by Month (Feb-Jun 2026)',
    config: {
        chartType: 'Column',
        categoryField: 'Month',
        categoryDateGrouping: 'Month',
        series: [
            { name: 'Revenue', valueField: 'Revenue' },
            { name: 'Revenue Target', valueField: 'RevenueTarget' },
            { name: 'Gross Profit', valueField: 'GrossProfit' }
        ],
        dataset: {
            filter: {
                logic: 'And',
                children: [
                    { field: 'Month', operator: 'IsGreaterThanOrEqualTo', value: '2026-02-01', fieldType: 'Date' },
                    { field: 'Month', operator: 'IsLessThanOrEqualTo', value: '2026-06-01', fieldType: 'Date' }
                ]
            }
        }
    }
};

const initialHistoryItem: DatAInsightsComposerHistoryItem = {
    id: 'marketing-initial-report',
    configs: [initialChartConfig],
    prompt: suggestions[0],
    createdAt: new Date()
};

interface GeneratedDataset {
    key: string;
    label: string;
    description: string;
    fields: FieldDescriptor[];
    rows: object[];
}

const reportDatasets: DatasetDescriptor[] = [
    salesPerformance as GeneratedDataset,
    customerOrders as GeneratedDataset,
    inventoryLevels as GeneratedDataset
].map((dataset) => ({
    id: dataset.key,
    label: dataset.label,
    description: dataset.description,
    fields: dataset.fields,
    data: dataset.rows.map((row) =>
        dataset.key === salesPerformance.key && 'Month' in row && typeof row.Month === 'string'
            ? { ...row, Month: new Date(row.Month) }
            : row
    )
}));

const transport: DatAInsightsComposerAITransport = {
    async sendPromptAsync({ systemPrompt, userPrompt, responseSchema, signal }) {
        const completionUrl = DEFAULT_DATAINSIGHTS_COMPLETION_URL;
        const schema =
            responseSchema && typeof responseSchema === 'object' && 'schema' in responseSchema
                ? responseSchema.schema
                : responseSchema;
        const response = await fetch(completionUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ systemPrompt, prompt: userPrompt, schema }),
            signal
        });

        if (!response.ok) {
            throw new Error(`AI request failed with status ${response.status}`);
        }

        const data = (await response.json()) as { text: string; finishReason?: string | null };
        return {
            content: data.text,
            refusal: null,
            finishReason: data.finishReason ?? null
        };
    }
};

const aiClient = createDefaultAIClient(transport);

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([initialChartConfig]);
    const [datasetId, setDatasetId] = React.useState<string>(INITIAL_DATASET_ID);
    const [prompt, setPrompt] = React.useState(suggestions[0]);
    const [editing, setEditing] = React.useState(true);
    const [sendTelemetry] = React.useState(() => createTelemetrySender());
    const mainRef = React.useRef<HTMLElement>(null);

    // The Composer focuses its prompt when it mounts with editing open, which scrolls the page that embeds
    // this demo down to it. It only claims focus when nothing else has it, so take it first without scrolling.
    React.useLayoutEffect(() => {
        if (document.activeElement === document.body) {
            mainRef.current?.focus({ preventScroll: true });
        }
    }, []);

    return (
        <main className="demo-preview" ref={mainRef} tabIndex={-1}>
            <div className="demo-suggestions" aria-labelledby="demo-suggestions-title">
                <h4 id="demo-suggestions-title" className="demo-suggestions-title">
                    For better results please test with the following prompts:
                </h4>
                <div className="demo-suggestion-list">
                    {suggestions.map((suggestion) => {
                        const isSelected = suggestion === prompt;

                        return (
                            <Button
                                key={suggestion}
                                type="button"
                                size="small"
                                rounded="full"
                                fillMode="outline"
                                togglable={true}
                                selected={isSelected}
                                svgIcon={isSelected ? checkIcon : undefined}
                                onClick={() => {
                                    setPrompt(suggestion);
                                    setEditing(true);
                                }}
                            >
                                {suggestion}
                            </Button>
                        );
                    })}
                </div>
            </div>

            <DatAInsightsComposer
                datasets={reportDatasets}
                configs={configs}
                initialHistory={{ items: [initialHistoryItem] }}
                initialCurrentHistoryId={initialHistoryItem.id}
                datasetId={datasetId}
                onDatasetResolve={(event) => setDatasetId(event.datasetId)}
                onConfigChange={(event) => {
                    setConfigs(event.values);
                    if ((event.origin === 'generate' || event.origin === 'refine') && event.prompt !== undefined) {
                        setPrompt(event.prompt);
                        void sendTelemetry(
                            'Prompt Response',
                            event.values.map((config) => config.componentType).join(', ')
                        );
                    }
                }}
                onRemove={() => setConfigs([])}
                onPromptSubmit={() => {
                    void sendTelemetry('Prompt Request');
                }}
                prompt={prompt}
                onPromptChange={(event) => setPrompt(event.value)}
                editing={editing}
                onEditingChange={(event) => setEditing(event.editing)}
                aiClient={aiClient}
            />
        </main>
    );
};

export default App;

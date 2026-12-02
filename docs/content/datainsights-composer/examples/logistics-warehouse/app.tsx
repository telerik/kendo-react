import * as React from 'react';
import { Chip } from '@progress/kendo-react-buttons';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerAIClient,
    DatAInsightsComposerAIResponse,
    DatAInsightsConfig,
    DatasetDescriptor
} from '@progress/kendo-react-datainsights-composer';
import { aiClient as baseAiClient } from './ai-client';
import { logisticsFields, runWarehouseQuery, WAREHOUSE_ROW_COUNT } from './warehouse';
import './styles.css';

const SAMPLE_PROMPTS = [
    'Show me which delivery zones had the largest increase in delays this month compared to last month.',
    'Which drivers had the most delayed deliveries this month?',
    'Average delay by traffic level this month, as a chart.'
];

interface WarehouseQueryStats {
    matchedRowCount: number;
    returnedRowCount: number;
    elapsedMs: number;
}

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);
    const [prompt, setPrompt] = React.useState('');
    const [data, setData] = React.useState<object[]>([]);
    const [queryStats, setQueryStats] = React.useState<WarehouseQueryStats | null>(null);
    const datasets = React.useMemo<DatasetDescriptor[]>(
        () => [
            {
                id: 'logistics_warehouse',
                description: 'Delivery warehouse rows returned by the warehouse query.',
                fields: logisticsFields,
                data
            }
        ],
        [data]
    );

    const hydrateFromWarehouse = React.useCallback((response: DatAInsightsComposerAIResponse) => {
        if (response.responseType !== 'Config' || !response.configs?.length) {
            return;
        }

        const result = runWarehouseQuery(response.configs);
        setData(result.rows);
        setQueryStats({
            matchedRowCount: result.matchedRowCount,
            returnedRowCount: result.returnedRowCount,
            elapsedMs: result.elapsedMs
        });
    }, []);

    // The AI sees only `logisticsFields`; the returned query runs against the warehouse rows.
    const aiClient = React.useMemo<DatAInsightsComposerAIClient>(
        () => ({
            async generateAsync(promptText, fields, options) {
                const response = await baseAiClient.generateAsync(promptText, fields, options);
                hydrateFromWarehouse(response);

                return response;
            },
            async refineAsync(followUpPrompt, fields, currentConfigs, options) {
                const response = await baseAiClient.refineAsync(followUpPrompt, fields, currentConfigs, options);
                hydrateFromWarehouse(response);

                return response;
            }
        }),
        [hydrateFromWarehouse]
    );

    return (
        <div>
            <p className="di-hint">
                {WAREHOUSE_ROW_COUNT.toLocaleString()} delivery records stay in the warehouse. The AI only sees their
                schema and decides which filters, groupings, and aggregations a question needs. Those run against the
                full warehouse, and only the matching result is rendered.
            </p>
            {queryStats && (
                <p className="di-hint">
                    Query matched {queryStats.matchedRowCount.toLocaleString()} of{' '}
                    {WAREHOUSE_ROW_COUNT.toLocaleString()} warehouse rows in {queryStats.elapsedMs}ms. Only{' '}
                    {queryStats.returnedRowCount.toLocaleString()} row(s) were passed to the composer.
                </p>
            )}
            <div className="di-sample-prompts">
                <span className="di-sample-prompts-label">Try one of these prompts</span>
                <div className="di-sample-prompts-list">
                    {[SAMPLE_PROMPTS.slice(0, 1), SAMPLE_PROMPTS.slice(1)].map((row) => (
                        <div className="di-sample-prompts-row" key={row[0]}>
                            {row.map((samplePrompt) => (
                                <Chip
                                    key={samplePrompt}
                                    text={samplePrompt}
                                    rounded="full"
                                    fillMode="outline"
                                    selected={samplePrompt === prompt}
                                    onClick={() => setPrompt(samplePrompt)}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <DatAInsightsComposer
                datasets={datasets}
                datasetId="logistics_warehouse"
                aiClient={aiClient}
                configs={configs}
                onConfigChange={(event) => setConfigs(event.values)}
                prompt={prompt}
                onPromptChange={(event) => setPrompt(event.value)}
            />
        </div>
    );
};

export default App;

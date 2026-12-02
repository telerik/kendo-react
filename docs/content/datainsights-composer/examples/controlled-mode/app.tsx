import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { DatAInsightsComposer, createDefaultAIClient } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerAITransport,
    DatAInsightsComposerConfigChangeEvent,
    DatAInsightsComposerPromptChangeEvent,
    DatAInsightsConfig
} from '@progress/kendo-react-datainsights-composer';
import { datasets } from './data';

const AI_ENDPOINT = 'https://demos.telerik.com/service/v2/ai/datainsightscomposer/completion';

interface CompletionResponse {
    text: string;
    finishReason?: string | null;
}

// The endpoint expects only the raw JSON schema, not the `{ name, schema, strict }` wrapper.
const getRawSchema = (responseSchema: unknown): unknown =>
    responseSchema && typeof responseSchema === 'object' && 'schema' in responseSchema
        ? responseSchema.schema
        : responseSchema;

const transport: DatAInsightsComposerAITransport = {
    async sendPromptAsync({ systemPrompt, userPrompt, responseSchema, signal }) {
        const response = await fetch(AI_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ systemPrompt, prompt: userPrompt, schema: getRawSchema(responseSchema) }),
            signal
        });

        if (!response.ok) {
            throw new Error(`AI request failed with status ${response.status}`);
        }

        const data = (await response.json()) as CompletionResponse;

        return { content: data.text, refusal: null, finishReason: data.finishReason ?? null };
    }
};

const aiClient = createDefaultAIClient(transport);

const initialConfigs: DatAInsightsConfig[] = [
    {
        componentType: 'Grid',
        title: 'Sales orders',
        config: {
            columns: [
                { field: 'OrderDate', title: 'Order date' },
                { field: 'Region', title: 'Region' },
                { field: 'Category', title: 'Category' },
                { field: 'Revenue', title: 'Revenue' }
            ],
            sortable: true,
            filterMode: 'None',
            groupable: false,
            reorderable: false,
            resizable: false,
            groupDescriptors: [],
            sortDescriptors: [],
            filterDescriptors: [],
            pageSize: 10,
            scrollMode: 'Scrollable',
            showToolBar: false
        }
    }
];

const App = () => {
    const [instanceKey, setInstanceKey] = React.useState(0);
    const [prompt, setPrompt] = React.useState('');
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>(initialConfigs);

    const handlePromptChange = (event: DatAInsightsComposerPromptChangeEvent) => {
        setPrompt(event.value);
    };

    const handleConfigChange = (event: DatAInsightsComposerConfigChangeEvent) => {
        setConfigs(event.values);
    };

    const updateState = () => {
        setPrompt('Group the orders by category');
        setConfigs((current) =>
            current.map((config) =>
                config.componentType === 'Grid'
                    ? { ...config, height: 300, config: { ...config.config, pageSize: 5 } }
                    : config
            )
        );
    };

    const resetState = () => {
        setPrompt('');
        setConfigs([]);
        setInstanceKey((key) => key + 1);
    };

    return (
        <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <Button onClick={updateState}>Update state</Button>
                <Button onClick={resetState}>Reset state</Button>
            </div>

            <DatAInsightsComposer
                key={instanceKey}
                datasets={datasets}
                aiClient={aiClient}
                prompt={prompt}
                configs={configs}
                defaultEditing={true}
                onPromptChange={handlePromptChange}
                onConfigChange={handleConfigChange}
            />
        </div>
    );
};

export default App;

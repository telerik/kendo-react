import * as React from 'react';
import axios from 'axios';
import { createDefaultAIClient, DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerAITransport,
    DatAInsightsConfig,
    DatAInsightsComposerHistoryItem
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
        try {
            const response = await axios.post<CompletionResponse>(
                AI_ENDPOINT,
                { systemPrompt, prompt: userPrompt, schema: getRawSchema(responseSchema) },
                { signal }
            );

            return {
                content: response.data.text,
                refusal: null,
                finishReason: response.data.finishReason ?? null
            };
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`AI request failed with status ${error.response?.status ?? 'unknown'}`);
            }

            throw error;
        }
    }
};

const aiClient = createDefaultAIClient(transport);

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);
    const [prompt, setPrompt] = React.useState('');
    const [history, setHistory] = React.useState<DatAInsightsComposerHistoryItem[]>([]);
    const [currentHistoryId, setCurrentHistoryId] = React.useState<string | null>(null);

    return (
        <DatAInsightsComposer
            datasets={datasets}
            aiClient={aiClient}
            configs={configs}
            onConfigChange={(event) => setConfigs(event.values)}
            prompt={prompt}
            onPromptChange={(event) => setPrompt(event.value)}
            history={{ items: history }}
            currentHistoryId={currentHistoryId}
            onHistoryItemCreate={(event) => {
                setHistory(event.history.items);
                setCurrentHistoryId(event.item.id);
            }}
            onHistoryItemRestore={(event) => setCurrentHistoryId(event.item.id)}
            onConfirm={(event) => setConfigs(event.configs)}
            // Discard can drop History items that the edit session created, so the History is replaced as a whole.
            onDiscard={(event) => {
                setConfigs(event.configs);
                setHistory(event.history.items);
                setCurrentHistoryId(event.currentHistoryId);
            }}
            onRemove={() => setConfigs([])}
        />
    );
};

export default App;

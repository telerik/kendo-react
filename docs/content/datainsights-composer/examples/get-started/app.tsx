import * as React from 'react';
import { DatAInsightsComposer, createDefaultAIClient } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsComposerAITransport } from '@progress/kendo-react-datainsights-composer';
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

const App = () => {
    return (
        <DatAInsightsComposer
            datasets={datasets}
            aiClient={aiClient}
            promptPlaceholder="Ask a question about the sales orders, for example: Show revenue by category"
            height={600}
        />
    );
};

export default App;

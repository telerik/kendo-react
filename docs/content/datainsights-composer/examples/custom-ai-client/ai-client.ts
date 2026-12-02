import { createDefaultAIClient } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsComposerAITransport } from '@progress/kendo-react-datainsights-composer';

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

export const transport: DatAInsightsComposerAITransport = {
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

export const aiClient = createDefaultAIClient(transport);

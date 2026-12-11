import { createDefaultAIClient } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsComposerAITransport } from '@progress/kendo-react-datainsights-composer';

const COMPLETION_URL = 'https://demos.telerik.com/service/v2/ai/datainsightscomposer/completion';

const transport: DatAInsightsComposerAITransport = {
    async sendPromptAsync({ systemPrompt, userPrompt, responseSchema, signal }) {
        const schema =
            responseSchema && typeof responseSchema === 'object' && 'schema' in responseSchema
                ? responseSchema.schema
                : responseSchema;
        const response = await fetch(COMPLETION_URL, {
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

export const aiClient = createDefaultAIClient(transport);

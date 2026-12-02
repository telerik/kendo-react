import { buildGenerationPrompt, toDatAInsightsComposerAIResponse } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerAIResponse,
    DatAInsightsConfig,
    FieldDescriptor,
    DatAInsightsComposerRawAIResponse
} from '@progress/kendo-react-datainsights-composer';
import { transport } from './ai-client';

export interface InsightsRequest {
    prompt: string;
    isRefine: boolean;
    configs: DatAInsightsConfig[];
    fields: FieldDescriptor[];
}

// Simulates a backend endpoint. In a real app, this code runs on the server.
export const requestInsights = async (
    { prompt, isRefine, configs, fields }: InsightsRequest,
    signal: AbortSignal
): Promise<DatAInsightsComposerAIResponse> => {
    const { content, refusal } = await transport.sendPromptAsync({
        systemPrompt: buildGenerationPrompt(fields, isRefine ? configs : undefined),
        userPrompt: prompt,
        signal
    });

    return content
        ? toDatAInsightsComposerAIResponse(JSON.parse(content) as DatAInsightsComposerRawAIResponse, fields)
        : { responseType: 'Unsupported', message: refusal ?? 'The request was refused.' };
};

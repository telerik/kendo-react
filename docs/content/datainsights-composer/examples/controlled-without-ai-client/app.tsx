import * as React from 'react';
import { Label } from '@progress/kendo-react-labels';
import { TextArea } from '@progress/kendo-react-inputs';
import {
    buildGenerationPrompt,
    DatAInsightsComposer,
    toDatAInsightsComposerAIResponse
} from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerHistoryItem,
    DatAInsightsComposerAIResponse,
    DatAInsightsComposerPromptCancelEvent,
    DatAInsightsComposerHistoryItemRestoreEvent,
    DatAInsightsComposerConfigChangeEvent,
    DatAInsightsComposerDiscardEvent,
    DatAInsightsComposerMessage,
    DatAInsightsComposerPromptChangeEvent,
    DatAInsightsComposerPromptSubmitEvent,
    DatAInsightsComposerConfirmEvent,
    DatAInsightsComposerStateChangeEvent,
    DatAInsightsConfig,
    DatAInsightsComposerRawAIResponse
} from '@progress/kendo-react-datainsights-composer';
import { transport } from './ai-client';
import { datasets } from './data';
import { RequestLog, useRequestLog } from './request-log';
import './styles.css';

const dataset = datasets[0];

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);
    const [history, setHistory] = React.useState<DatAInsightsComposerHistoryItem[]>([]);
    const [currentHistoryId, setCurrentHistoryId] = React.useState<string | null>(null);
    const [prompt, setPrompt] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [message, setMessage] = React.useState<DatAInsightsComposerMessage | null>(null);
    const [instructions, setInstructions] = React.useState(
        'Always prefer a Chart over a Grid when the request is ambiguous.'
    );
    const { entries, log, clear } = useRequestLog();
    const requestRef = React.useRef<AbortController | null>(null);

    const addHistoryItem = (nextConfigs: DatAInsightsConfig[], submitted: string) => {
        const current = history.findIndex((entry) => entry.id === currentHistoryId);
        const kept = current === -1 ? history : history.slice(0, current + 1);
        const item: DatAInsightsComposerHistoryItem = {
            id: `host-history-${crypto.randomUUID()}`,
            configs: nextConfigs,
            prompt: submitted,
            createdAt: new Date()
        };
        setHistory([...kept, item]);
        setCurrentHistoryId(item.id);
    };

    const handlePromptSubmit = async ({
        prompt: submitted,
        isRefine,
        hasDataset,
        clarifiesPrompt
    }: DatAInsightsComposerPromptSubmitEvent) => {
        // A clarification answer is meaningless alone, so it is sent with the request it answers.
        const userPrompt = clarifiesPrompt
            ? `Original request: "${clarifiesPrompt}"\nClarifying question: "${
                  message?.text ?? ''
              }"\nUser's answer: "${submitted}"`
            : submitted;
        log(
            'composer',
            'onPromptSubmit',
            `isRefine: ${isRefine}, hasDataset: ${hasDataset}${
                clarifiesPrompt ? `, clarifiesPrompt: "${clarifiesPrompt}"` : ''
            }. Without an aiClient the composer only reports the prompt. The app runs the request.`,
            submitted
        );
        setLoading(true);
        setMessage(null);
        const controller = new AbortController();
        requestRef.current = controller;
        log('host', 'loading = true', 'The loader is driven by the `loading` prop. Any previous message is cleared.');

        try {
            const method = isRefine ? 'refine' : 'generate';
            const systemPrompt = [buildGenerationPrompt(dataset.fields, isRefine ? configs : undefined), instructions]
                .filter(Boolean)
                .join('\n\n');
            log(
                'host',
                `Build system prompt (${method})`,
                isRefine
                    ? `buildGenerationPrompt(fields, currentConfigs): ${configs.length} rendered config(s) are included so the model edits them. ${systemPrompt.length} characters.`
                    : `buildGenerationPrompt(fields): no current configs, so the model starts from scratch. ${systemPrompt.length} characters.`,
                systemPrompt
            );

            log(
                'llm',
                'Request sent',
                'POST to the DatAInsightsComposer completion endpoint with the system and user prompts.',
                userPrompt
            );
            const startedAt = performance.now();
            const { content, refusal, finishReason } = await transport.sendPromptAsync({
                systemPrompt,
                userPrompt,
                signal: controller.signal
            });
            log(
                'llm',
                'Response received',
                `${Math.round(performance.now() - startedAt)} ms, finishReason: ${finishReason ?? 'none'}${
                    refusal ? `, refusal: ${refusal}` : ''
                }.`,
                content ?? undefined
            );

            const response: DatAInsightsComposerAIResponse = content
                ? toDatAInsightsComposerAIResponse(
                      JSON.parse(content) as DatAInsightsComposerRawAIResponse,
                      dataset.fields
                  )
                : { responseType: 'Unsupported', message: refusal ?? 'The request was refused.' };
            log(
                'host',
                'Parse response',
                `toDatAInsightsComposerAIResponse: responseType ${response.responseType}, ${
                    response.configs?.length ?? 0
                } config(s).`
            );

            if (response.responseType === 'Config' && response.configs?.length) {
                setConfigs(response.configs);
                addHistoryItem(response.configs, clarifiesPrompt ?? submitted);
                setPrompt('');
                log(
                    'host',
                    'Apply result',
                    'configs and history updated and the prompt cleared. The composer opens edit mode so the result can be saved or discarded.'
                );
            } else {
                const text = response.message ?? 'The request could not be fulfilled.';
                const type = response.responseType === 'Clarification' ? 'clarification' : 'unsupported';
                setMessage({ type, text });
                log('host', `message = ${type}`, 'Shown by the composer through the `message` prop.', text);
            }
        } catch (error) {
            // A stopped request is already reported by `onPromptCancel`.
            if (controller.signal.aborted) {
                return;
            }
            const text = error instanceof Error ? error.message : 'The AI request failed.';
            setMessage({ type: 'error', text });
            log('host', 'message = error', 'The request or parsing threw. The error is shown through `message`.', text);
        } finally {
            if (!controller.signal.aborted) {
                requestRef.current = null;
                setLoading(false);
                log('host', 'loading = false');
            }
        }
    };

    const handlePromptChange = (event: DatAInsightsComposerPromptChangeEvent) => {
        setPrompt(event.value);
        log('composer', 'onPromptChange', 'Fired on every keystroke.', event.value, 'prompt-change');
    };

    const handleStateChange = (event: DatAInsightsComposerStateChangeEvent) => {
        log('composer', 'onStateChange', `${event.previousState} -> ${event.state}`);
    };

    const handleCancel = (event: DatAInsightsComposerPromptCancelEvent) => {
        requestRef.current?.abort();
        requestRef.current = null;
        setLoading(false);
        log(
            'composer',
            'onPromptCancel',
            `operation: ${event.operation}. The app aborts its fetch and sets loading = false.`
        );
    };

    const handleConfigChange = (event: DatAInsightsComposerConfigChangeEvent) => {
        setConfigs(event.values);
        log(
            'composer',
            'onConfigChange',
            `origin: ${event.origin}, ${event.values.length} config(s). The app stores them in \`configs\`.`
        );
    };

    const handleHistoryItemRestore = (event: DatAInsightsComposerHistoryItemRestoreEvent) => {
        setCurrentHistoryId(event.item.id);
        log(
            'composer',
            'onHistoryItemRestore',
            `Restored "${event.item.prompt}". The app updates \`currentHistoryId\`.`
        );
    };

    const handleConfirm = (event: DatAInsightsComposerConfirmEvent) => {
        setConfigs(event.configs);
        log('composer', 'onConfirm', `${event.configs.length} config(s) committed.`, event.json);
    };

    const handleDiscard = (event: DatAInsightsComposerDiscardEvent) => {
        setConfigs(event.configs);
        setHistory(event.history.items);
        setCurrentHistoryId(event.currentHistoryId);
        log(
            'composer',
            'onDiscard',
            `Rolled back to ${event.configs.length} config(s) and ${event.history.items.length} History item(s).`
        );
    };

    const handleRemove = () => {
        setConfigs([]);
        setHistory([]);
        setCurrentHistoryId(null);
        log('composer', 'onRemove', 'The app clears configs and History.');
    };

    return (
        <div className="di-host-layout">
            <section className="di-host-side" aria-labelledby="di-host-settings-heading">
                <div className="di-host-section-heading">
                    <h2 id="di-host-settings-heading">Prompt</h2>
                </div>
                <div className="di-host-control">
                    <Label editorId="di-host-instructions">Extra system instructions</Label>
                    <TextArea
                        id="di-host-instructions"
                        value={instructions}
                        rows={3}
                        onChange={(event) => setInstructions(event.value ?? '')}
                    />
                    <p className="di-host-hint">Appended to the built-in system prompt on every request.</p>
                </div>

                <RequestLog entries={entries} onClear={clear} />
            </section>

            <section className="di-host-preview" aria-labelledby="di-host-preview-heading">
                <h2 id="di-host-preview-heading">DatAInsights Composer</h2>
                <DatAInsightsComposer
                    datasets={datasets}
                    configs={configs}
                    message={message}
                    history={{ items: history }}
                    currentHistoryId={currentHistoryId}
                    prompt={prompt}
                    loading={loading}
                    onPromptChange={handlePromptChange}
                    onPromptSubmit={handlePromptSubmit}
                    onPromptCancel={handleCancel}
                    onStateChange={handleStateChange}
                    onConfigChange={handleConfigChange}
                    onHistoryItemRestore={handleHistoryItemRestore}
                    onConfirm={handleConfirm}
                    onDiscard={handleDiscard}
                    onRemove={handleRemove}
                />
            </section>
        </div>
    );
};

export default App;

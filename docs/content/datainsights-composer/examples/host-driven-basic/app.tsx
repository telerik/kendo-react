import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerConfigChangeEvent,
    DatAInsightsComposerMessage,
    DatAInsightsComposerPromptSubmitEvent,
    DatAInsightsConfig
} from '@progress/kendo-react-datainsights-composer';
import { requestInsights } from './backend';
import { datasets } from './data';

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);
    const [loading, setLoading] = React.useState(false);
    const [message, setMessage] = React.useState<DatAInsightsComposerMessage | null>(null);
    const controllerRef = React.useRef<AbortController | null>(null);

    const handlePromptSubmit = async (event: DatAInsightsComposerPromptSubmitEvent) => {
        controllerRef.current?.abort();

        const controller = new AbortController();
        controllerRef.current = controller;
        setMessage(null);
        setLoading(true);

        try {
            const result = await requestInsights(
                { prompt: event.prompt, isRefine: event.isRefine, configs, fields: datasets[0].fields },
                controller.signal
            );

            if (result.responseType === 'Config' && result.configs) {
                setConfigs(result.configs);
            } else {
                setMessage({
                    type: result.responseType === 'Clarification' ? 'clarification' : 'unsupported',
                    text: result.message ?? 'The request cannot be fulfilled.'
                });
            }
        } catch {
            if (!controller.signal.aborted) {
                setMessage({ type: 'error', text: 'The request failed. Please try again.' });
            }
        } finally {
            if (controllerRef.current === controller) {
                setLoading(false);
            }
        }
    };

    const handleConfigChange = (event: DatAInsightsComposerConfigChangeEvent) => {
        setConfigs(event.values);
    };

    return (
        <DatAInsightsComposer
            datasets={datasets}
            configs={configs}
            loading={loading}
            message={message}
            defaultPrompt="Show the revenue by month as a column chart"
            onPromptSubmit={handlePromptSubmit}
            onPromptCancel={() => controllerRef.current?.abort()}
            onConfigChange={handleConfigChange}
        />
    );
};

export default App;

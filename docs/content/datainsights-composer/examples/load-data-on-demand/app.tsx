import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { fetchOrders, ordersDataset } from './data';

const App = () => {
    const [datasets, setDatasets] = React.useState<DatasetDescriptor[]>([ordersDataset]);
    const [status, setStatus] = React.useState('The data is not loaded yet.');
    const request = React.useRef<AbortController | null>(null);

    React.useEffect(() => () => request.current?.abort(), []);

    const handlePromptSubmit = async () => {
        if (datasets[0].data || request.current) {
            return;
        }

        const controller = new AbortController();
        request.current = controller;
        setStatus('Loading orders from the remote service...');

        try {
            const data = await fetchOrders(controller.signal);
            if (!controller.signal.aborted) {
                setDatasets((current) => current.map((dataset) => ({ ...dataset, data })));
                setStatus(`Loaded ${data.length} orders from the remote service.`);
            }
        } catch (error: unknown) {
            if (!controller.signal.aborted) {
                setStatus(error instanceof Error ? error.message : 'Loading orders failed.');
            }
        } finally {
            if (request.current === controller) {
                request.current = null;
            }
        }
    };

    const handlePromptCancel = () => {
        if (!request.current) {
            return;
        }

        request.current.abort();
        request.current = null;
        setStatus('Loading cancelled. Submit a prompt to try again.');
    };

    return (
        <div>
            <p role="status">{status}</p>
            <DatAInsightsComposer
                datasets={datasets}
                aiClient={aiClient}
                defaultPrompt="Show total freight by ship country as a column chart"
                onPromptSubmit={handlePromptSubmit}
                onPromptCancel={handlePromptCancel}
            />
        </div>
    );
};

export default App;

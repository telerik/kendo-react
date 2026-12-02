import * as React from 'react';
import { process } from '@progress/kendo-data-query';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import type { DropDownListChangeEvent } from '@progress/kendo-react-dropdowns';
import { Label } from '@progress/kendo-react-labels';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerDataProcessEvent,
    DatAInsightsComposerErrorEvent
} from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const PROCESSING_OPTIONS = ['Host', 'Built-in'];
const LATENCY_OPTIONS = ['None', '1 second'];
const FAILURE_OPTIONS = ['No', 'Yes'];
const MAX_LOG_LINES = 10;

const delay = (ms: number, signal: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
        const timer = setTimeout(resolve, ms);
        signal.addEventListener(
            'abort',
            () => {
                clearTimeout(timer);
                reject(new DOMException('Aborted', 'AbortError'));
            },
            { once: true }
        );
    });

interface SettingControlProps {
    id: string;
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

const SettingControl = ({ id, label, value, options, onChange }: SettingControlProps) => (
    <div className="di-process-control">
        <Label editorId={id}>{label}</Label>
        <DropDownList
            id={id}
            data={options}
            value={value}
            onChange={(event: DropDownListChangeEvent) => onChange(event.value as string)}
        />
    </div>
);

const App = () => {
    const [processing, setProcessing] = React.useState('Host');
    const [latency, setLatency] = React.useState('None');
    const [failing, setFailing] = React.useState('No');
    const [log, setLog] = React.useState<string[]>([]);

    const addLog = (line: string) => setLog((lines) => [...lines, line].slice(-MAX_LOG_LINES));

    // A real host would query a server here; `state` carries the config's filter, sort, and row limit.
    const handleDataProcess = async ({
        componentType,
        dataset,
        state,
        signal
    }: DatAInsightsComposerDataProcessEvent) => {
        const aborted = () => (signal.aborted ? ' (aborted, result ignored)' : '');
        addLog(`${componentType}: processing ${dataset.data?.length ?? 0} rows${aborted()}`);
        if (latency !== 'None') {
            await delay(1000, signal);
        }
        if (failing === 'Yes') {
            throw new Error('Simulated server error');
        }
        const rows = process(dataset.data ?? [], state ?? {}).data as object[];
        addLog(`${componentType}: host returned ${rows.length} rows${aborted()}`);
        return rows;
    };

    const handleError = ({ error, operation }: DatAInsightsComposerErrorEvent) => {
        addLog(`${operation} failed: ${error instanceof Error ? error.message : String(error)}`);
    };

    return (
        <div className="di-process-demo">
            <div className="di-process-panel">
                <div className="di-process-grid">
                    <SettingControl
                        id="data-process-processing"
                        label="Processing"
                        value={processing}
                        options={PROCESSING_OPTIONS}
                        onChange={setProcessing}
                    />
                    <SettingControl
                        id="data-process-latency"
                        label="Latency"
                        value={latency}
                        options={LATENCY_OPTIONS}
                        onChange={setLatency}
                    />
                    <SettingControl
                        id="data-process-failure"
                        label="Fail"
                        value={failing}
                        options={FAILURE_OPTIONS}
                        onChange={setFailing}
                    />
                </div>
                <p className="di-process-hint">
                    The handler returns the rows each config shows instead of the built-in filter, sort, and row limit.
                    Changes apply the next time a config is generated or refined.
                </p>
            </div>

            <DatAInsightsComposer
                datasets={datasets}
                aiClient={aiClient}
                onDataProcess={processing === 'Host' ? handleDataProcess : undefined}
                onError={handleError}
                defaultPrompt="Show the top 5 sales people by sales year to date as a grid"
            />

            <div>
                <div className="di-process-section-title">Log</div>
                <pre className="di-process-log">{log.length ? log.join('\n') : 'No calls yet.'}</pre>
            </div>
        </div>
    );
};

export default App;

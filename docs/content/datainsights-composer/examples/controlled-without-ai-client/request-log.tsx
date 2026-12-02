import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';

const MAX_LOG_ENTRIES = 200;
const SOURCE_LABELS = { composer: 'Composer event', host: 'Host', llm: 'LLM' } as const;

export type LogSource = keyof typeof SOURCE_LABELS;

interface LogEntry {
    id: number;
    time: string;
    source: LogSource;
    title: string;
    text?: string;
    detail?: string;
    count: number;
    mergeKey?: string;
}

const formatTime = (date: Date) =>
    `${date.toLocaleTimeString('en-GB')}.${String(date.getMilliseconds()).padStart(3, '0')}`;

export const useRequestLog = () => {
    const [entries, setEntries] = React.useState<LogEntry[]>([]);
    const nextEntryId = React.useRef(0);

    // Consecutive entries with the same `mergeKey` collapse into one with a counter, for example, keystrokes.
    const log = (source: LogSource, title: string, text?: string, detail?: string, mergeKey?: string) => {
        const id = nextEntryId.current++;
        const time = formatTime(new Date());
        setEntries((previous) => {
            const last = previous[previous.length - 1];
            if (mergeKey && last?.mergeKey === mergeKey) {
                return [...previous.slice(0, -1), { ...last, time, detail, count: last.count + 1 }];
            }

            return [...previous, { id, time, source, title, text, detail, count: 1, mergeKey }].slice(-MAX_LOG_ENTRIES);
        });
    };

    const clear = () => setEntries([]);

    return { entries, log, clear };
};

interface RequestLogProps {
    entries: LogEntry[];
    onClear: () => void;
}

export const RequestLog = ({ entries, onClear }: RequestLogProps) => {
    const logEndRef = React.useRef<HTMLLIElement | null>(null);

    React.useEffect(() => {
        logEndRef.current?.scrollIntoView({ block: 'nearest' });
    }, [entries]);

    return (
        <>
            <div className="di-host-section-heading">
                <h2 id="di-host-log-heading">Log</h2>
                <Button type="button" fillMode="outline" onClick={onClear}>
                    Clear log
                </Button>
            </div>
            {entries.length === 0 ? (
                <p className="di-host-log-empty">Submit a prompt to see each phase of the request.</p>
            ) : (
                <ol className="di-host-log" aria-labelledby="di-host-log-heading">
                    {entries.map((entry) => (
                        <li key={entry.id} className={`di-host-log-entry di-host-log-entry--${entry.source}`}>
                            <div className="di-host-log-meta">
                                <span className="di-host-log-source">{SOURCE_LABELS[entry.source]}</span>
                                <time>{entry.time}</time>
                                {entry.count > 1 && <span>x{entry.count}</span>}
                            </div>
                            <div className="di-host-log-title">{entry.title}</div>
                            {entry.text && <div className="di-host-log-text">{entry.text}</div>}
                            {entry.detail && (
                                <details>
                                    <summary>Show content</summary>
                                    <pre>{entry.detail}</pre>
                                </details>
                            )}
                        </li>
                    ))}
                    <li ref={logEndRef} aria-hidden="true" />
                </ol>
            )}
        </>
    );
};

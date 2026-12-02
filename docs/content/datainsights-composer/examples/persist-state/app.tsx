import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    ChartType,
    DatAInsightsComposerConfirmEvent,
    DatAInsightsComposerHistory,
    DatAInsightsComposerHistoryItemCreateEvent,
    DatAInsightsConfig
} from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const REPORT_KEY = 'datainsights-demo-report';
const HISTORY_KEY = 'datainsights-demo-history';

const load = <T,>(key: string): T | undefined => {
    const json = localStorage.getItem(key);

    return json ? (JSON.parse(json) as T) : undefined;
};

const revenueChart = (
    title: string,
    chartType: ChartType,
    categoryField: string,
    showLabels = false
): DatAInsightsConfig => ({
    componentType: 'Chart',
    title,
    config: {
        chartType,
        categoryField,
        series: [{ name: 'Revenue', valueField: 'revenue', ...(showLabels ? { labels: { visible: true } } : {}) }],
        dataset: { aggregates: [{ field: 'revenue', aggregate: 'Sum' }] }
    }
});

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60 * 1000);

// Used until the user generates or confirms something that is saved.
const initialHistory: DatAInsightsComposerHistory = {
    items: [
        {
            id: 'persist-state-history-1',
            prompt: 'Show the revenue by month as a column chart',
            configs: [revenueChart('Revenue by Month', 'Column', 'month')],
            createdAt: minutesAgo(30)
        },
        {
            id: 'persist-state-history-2',
            prompt: 'Show the revenue by region as a bar chart',
            configs: [revenueChart('Revenue by Region', 'Bar', 'region')],
            createdAt: minutesAgo(20)
        },
        {
            id: 'persist-state-history-3',
            prompt: 'Show the values on the bars',
            configs: [revenueChart('Revenue by Region', 'Bar', 'region', true)],
            createdAt: minutesAgo(10)
        }
    ]
};

const App = () => {
    const [instanceKey, setInstanceKey] = React.useState(0);
    const [savedConfigs] = React.useState(() => load<DatAInsightsConfig[]>(REPORT_KEY));
    const [savedHistory] = React.useState(() => load<DatAInsightsComposerHistory>(HISTORY_KEY));

    const handleConfirm = (event: DatAInsightsComposerConfirmEvent) => {
        localStorage.setItem(REPORT_KEY, event.json);
    };

    const handleHistoryItemCreate = (event: DatAInsightsComposerHistoryItemCreateEvent) => {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(event.history));
    };

    const clearStorage = () => {
        localStorage.removeItem(REPORT_KEY);
        localStorage.removeItem(HISTORY_KEY);
        setInstanceKey((key) => key + 1);
    };

    // After Clear storage the composer restarts empty, without the saved or the initial report.
    const isInitialMount = instanceKey === 0;

    return (
        <div>
            <div className="di-persist-bar">
                <Button onClick={clearStorage}>Clear storage</Button>
            </div>
            <DatAInsightsComposer
                key={instanceKey}
                datasets={datasets}
                aiClient={aiClient}
                defaultEditing={isInitialMount}
                defaultPrompt={isInitialMount ? 'Switch to a pie chart' : undefined}
                defaultConfigs={isInitialMount ? savedConfigs : undefined}
                initialHistory={isInitialMount ? savedHistory ?? initialHistory : undefined}
                onConfirm={handleConfirm}
                onHistoryItemCreate={handleHistoryItemCreate}
            />
        </div>
    );
};

export default App;

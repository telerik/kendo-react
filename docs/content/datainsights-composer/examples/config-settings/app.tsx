import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type {
    DatAInsightsComposerConfigChangeEvent,
    DatAInsightsComposerConfigSettings,
    DatAInsightsComposerHistoryItem,
    DatAInsightsConfig
} from '@progress/kendo-react-datainsights-composer';
import { useConfigurator } from '@docs-shared/configurator';
import type { ConfigSection, SegmentedControl } from '@docs-shared/configurator';
import '@docs-shared/event-log.css';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const AI = 'AI';
const TOGGLE_OPTIONS = ['On', 'Off', AI];
const FILTER_MODE_OPTIONS = ['None', 'Row', 'Menu', AI];

const toSegments = (options: string[]) => options.map((value) => ({ value }));

const INITIAL_PROMPT = 'Show sales by territory as a grid';

const initialConfigs: DatAInsightsConfig[] = [
    {
        componentType: 'Grid',
        title: 'Sales by Territory',
        config: {
            columns: [
                { field: 'Territory', title: 'Territory' },
                { field: 'Name', title: 'Sales Representative' },
                { field: 'SalesYTD', title: 'Sales YTD' },
                { field: 'SalesQuota', title: 'Annual Sales Quota (USD)' }
            ],
            sortable: true,
            filterMode: 'None',
            groupable: false,
            reorderable: false,
            resizable: false,
            groupDescriptors: [],
            sortDescriptors: [{ field: 'Territory', direction: 'Ascending' }],
            filterDescriptors: [],
            pageSize: 10,
            scrollMode: 'Scrollable',
            showToolBar: false
        }
    }
];

const initialHistoryItem: DatAInsightsComposerHistoryItem = {
    id: 'config-settings-initial-report',
    configs: initialConfigs,
    prompt: INITIAL_PROMPT,
    createdAt: new Date()
};

const ConfigSettingsIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M6 2.5C4.9 2.5 4.5 3 4.5 4V6C4.5 7 4 7.8 3 8C4 8.2 4.5 9 4.5 10V12C4.5 13 4.9 13.5 6 13.5M10 2.5C11.1 2.5 11.5 3 11.5 4V6C11.5 7 12 7.8 13 8C12 8.2 11.5 9 11.5 10V12C11.5 13 11.1 13.5 10 13.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const toBoolean = (value: string | undefined): boolean | undefined =>
    value === undefined || value === AI ? undefined : value === 'On';

const toggle = (label: string, name: string): SegmentedControl => ({
    type: 'segmented',
    name,
    label,
    options: toSegments(TOGGLE_OPTIONS),
    defaultValue: AI,
    fullWidth: true
});

const sections: ConfigSection[] = [
    {
        label: 'Grid',
        controls: [
            toggle('Sortable', 'sortable'),
            toggle('Groupable', 'groupable'),
            toggle('Reorderable', 'reorderable'),
            toggle('Resizable', 'resizable'),
            toggle('Show toolbar', 'showToolBar'),
            {
                type: 'segmented',
                name: 'filterMode',
                label: 'Filter mode',
                options: toSegments(FILTER_MODE_OPTIONS),
                defaultValue: AI,
                fullWidth: true
            }
        ]
    },
    {
        label: 'Chart',
        controls: [toggle('Legend', 'legend'), toggle('Tooltip', 'tooltip')]
    }
];

const App = () => {
    const config = useConfigurator({ sections });
    const [prompt, setPrompt] = React.useState(INITIAL_PROMPT);

    const { legend, tooltip, sortable, groupable, reorderable, resizable, showToolBar, filterMode } = config;

    const configSettings = React.useMemo<DatAInsightsComposerConfigSettings>(
        () => ({
            grid: {
                sortable: toBoolean(sortable),
                groupable: toBoolean(groupable),
                reorderable: toBoolean(reorderable),
                resizable: toBoolean(resizable),
                showToolBar: toBoolean(showToolBar),
                filterMode: filterMode === undefined || filterMode === AI ? undefined : filterMode
            },
            chart: {
                legend: { visible: toBoolean(legend) },
                tooltip: { visible: toBoolean(tooltip) }
            }
        }),
        [sortable, groupable, reorderable, resizable, showToolBar, filterMode, legend, tooltip]
    );

    const handleConfigChange = (event: DatAInsightsComposerConfigChangeEvent) => {
        // The composer clears the prompt after a generate or refine, so the app puts it back.
        if ((event.origin === 'generate' || event.origin === 'refine') && event.prompt !== undefined) {
            setPrompt(event.prompt);
        }
    };

    return (
        <div className="di-settings-demo">
            <DatAInsightsComposer
                datasets={datasets}
                aiClient={aiClient}
                configSettings={configSettings}
                defaultConfigs={initialConfigs}
                initialHistory={{ items: [initialHistoryItem] }}
                initialCurrentHistoryId={initialHistoryItem.id}
                defaultEditing={true}
                prompt={prompt}
                onPromptChange={(event) => setPrompt(event.value)}
                onConfigChange={handleConfigChange}
            />

            <div className="event-log-panel">
                <div className="event-log-header">
                    <div className="event-log-title">
                        <ConfigSettingsIcon />
                        <span>configSettings</span>
                    </div>
                </div>
                <div className="event-log-body">
                    <pre className="di-settings-json" tabIndex={0} aria-label="configSettings value">
                        {JSON.stringify(configSettings, null, 2)}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default App;

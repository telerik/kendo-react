import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { useConfigurator } from '@docs-shared/configurator';
import type { ConfigSection } from '@docs-shared/configurator';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const ALL_COLUMNS = [
    { field: 'SalesOrderID', title: 'Sales Order ID' },
    { field: 'OrderDate', title: 'Order Date' },
    { field: 'ShipDate', title: 'Ship Date' },
    { field: 'SubTotal', title: 'Subtotal (USD)' },
    { field: 'TaxAmt', title: 'Tax (USD)' },
    { field: 'Freight', title: 'Freight (USD)' },
    { field: 'TotalDue', title: 'Order Total (USD)' },
    { field: 'OrderChannel', title: 'Order Channel' },
    { field: 'Territory', title: 'Territory' },
    { field: 'TerritoryGroup', title: 'Territory Group' },
    { field: 'SalesPerson', title: 'Sales Representative' }
];

const gridConfig = (description: string, config: Record<string, unknown>): DatAInsightsConfig =>
    ({
        componentType: 'Grid',
        description,
        config: {
            columns: ALL_COLUMNS,
            sortable: true,
            filterMode: 'None',
            groupable: false,
            reorderable: true,
            resizable: true,
            groupDescriptors: [],
            sortDescriptors: [],
            filterDescriptors: [],
            pageSize: 10,
            scrollMode: 'Scrollable',
            showToolBar: false,
            ...config
        }
    } as DatAInsightsConfig);

interface WideGridScenario {
    id: string;
    heading: string;
    summary: string;
    prompts?: string[];
    config: DatAInsightsConfig;
}

const SCENARIOS: WideGridScenario[] = [
    {
        id: 'default',
        heading: 'Default: scrolls sideways',
        summary:
            'All 11 columns do not fit at a readable width, so each gets 150px and the grid scrolls sideways instead of squeezing the headers.',
        prompts: ['Fit all columns to the width', 'Show only the order id, the date and the total'],
        config: gridConfig('Every column of the orders dataset.', {})
    },
    {
        id: 'fit-columns',
        heading: 'fitColumns: all columns fit the width',
        summary:
            'The config sets fitColumns to true, so there is no sideways scroll and the columns share the width. The AI sets this when the user asks to fit the columns.',
        prompts: ['Scroll the grid sideways instead'],
        config: gridConfig('The same grid, fitted to the width.', { fitColumns: true })
    },
    {
        id: 'own-widths',
        heading: 'Columns with their own width',
        summary:
            'A width set on a column is kept. Only the columns without one get the default 150px, and the grid scrolls when the total does not fit.',
        prompts: ['Fit all columns to the width', 'Make the columns readable and scroll horizontally'],
        config: gridConfig('The first two columns set their own width.', {
            columns: ALL_COLUMNS.map((column, index) => (index < 2 ? { ...column, width: '90px' } : column))
        })
    },
    {
        id: 'few-columns',
        heading: 'Few columns: nothing to scroll',
        summary: 'Three columns fit at a readable width, so no width is forced and the grid fills the available space.',
        prompts: ['Show all the columns of the orders', 'Add the order date and the sales representative'],
        config: gridConfig('Three columns only.', {
            columns: [ALL_COLUMNS[0], ALL_COLUMNS[8], ALL_COLUMNS[6]]
        })
    }
];

const ScenarioComposer = ({ scenario }: { scenario: WideGridScenario }) => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([scenario.config]);

    return (
        <DatAInsightsComposer
            datasets={datasets}
            aiClient={aiClient}
            configs={configs}
            defaultEditing={true}
            refinePromptPlaceholder={
                scenario.prompts ? `Try: ${scenario.prompts.map((prompt) => `"${prompt}"`).join(', ')}` : undefined
            }
            onConfigChange={(event) => setConfigs(event.values)}
            onConfirm={(event) => setConfigs(event.configs)}
            onDiscard={(event) => setConfigs(event.configs)}
        />
    );
};

const sections: ConfigSection[] = [
    {
        label: 'Scenario',
        controls: [
            {
                type: 'radio',
                name: 'scenario',
                options: SCENARIOS.map((item) => item.heading),
                defaultValue: SCENARIOS[0].heading
            }
        ]
    }
];

const App = () => {
    const config = useConfigurator({ sections });
    const scenario = SCENARIOS.find((item) => item.heading === config.scenario) ?? SCENARIOS[0];

    return (
        <div>
            <p className="di-hint">{scenario.summary}</p>
            <ScenarioComposer key={scenario.id} scenario={scenario} />
        </div>
    );
};

export default App;

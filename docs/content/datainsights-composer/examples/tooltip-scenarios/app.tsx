import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { useConfigurator } from '@docs-shared/configurator';
import type { ConfigSection } from '@docs-shared/configurator';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

interface TooltipScenario {
    id: string;
    heading: string;
    summary: string;
    datasetId: string;
    config: DatAInsightsConfig;
}

const SCENARIOS: TooltipScenario[] = [
    {
        id: 'default',
        heading: 'Default tooltip',
        summary:
            'The config sets no tooltip, so the chart shows the tooltip by default. Hover a column to see its category and value.',
        datasetId: 'regional_sales',
        config: {
            componentType: 'Chart',
            description: 'Total revenue per region.',
            config: {
                chartType: 'Column',
                categoryField: 'region',
                series: [{ name: 'Revenue', valueField: 'revenue' }],
                dataset: { aggregates: [{ field: 'revenue', aggregate: 'Sum' }] }
            }
        }
    },
    {
        id: 'shared-format',
        heading: 'Shared tooltip with a number format',
        summary:
            'The shared option shows one tooltip for all series at a category, and the format option formats the values as currency.',
        datasetId: 'sales_persons',
        config: {
            componentType: 'Chart',
            description: 'Year-to-date sales and annual quota per sales representative.',
            config: {
                chartType: 'Column',
                categoryField: 'Name',
                series: [
                    { name: 'Sales YTD', valueField: 'SalesYTD' },
                    { name: 'Annual quota', valueField: 'SalesQuota' }
                ],
                tooltip: { visible: true, shared: true, format: '{0:C0}' },
                legend: { visible: true, position: 'Bottom' }
            }
        }
    },
    {
        id: 'pie-format',
        heading: 'Pie with a formatted tooltip',
        summary: 'Each slice shows its formatted value when you hover it.',
        datasetId: 'regional_sales',
        config: {
            componentType: 'Chart',
            description: 'Total revenue per product category.',
            config: {
                chartType: 'Pie',
                categoryField: 'category',
                series: [{ name: 'Revenue', valueField: 'revenue' }],
                tooltip: { visible: true, format: '{0:N0}' },
                legend: { visible: true, position: 'Right' }
            }
        }
    },
    {
        id: 'hidden',
        heading: 'Tooltip turned off',
        summary:
            'Setting tooltip.visible to false hides the tooltip, as the configSettings.chart.tooltip option can do for every chart.',
        datasetId: 'regional_sales',
        config: {
            componentType: 'Chart',
            description: 'Total units sold per month.',
            config: {
                chartType: 'Line',
                categoryField: 'month',
                series: [{ name: 'Units sold', valueField: 'unitsSold' }],
                dataset: { aggregates: [{ field: 'unitsSold', aggregate: 'Sum' }] },
                tooltip: { visible: false }
            }
        }
    }
];

const ScenarioComposer = ({ scenario }: { scenario: TooltipScenario }) => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([scenario.config]);
    const scenarioDatasets = React.useMemo(
        () => datasets.filter((dataset) => dataset.id === scenario.datasetId),
        [scenario.datasetId]
    );

    return (
        <DatAInsightsComposer
            datasets={scenarioDatasets}
            aiClient={aiClient}
            configs={configs}
            onConfigChange={(event) => setConfigs(event.values)}
            onConfirm={(event) => setConfigs(event.configs)}
            onDiscard={(event) => setConfigs(event.configs)}
            onRemove={() => setConfigs([])}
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

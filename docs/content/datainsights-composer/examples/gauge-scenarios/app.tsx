import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { useConfigurator } from '@docs-shared/configurator';
import type { ConfigSection } from '@docs-shared/configurator';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

interface GaugeScenario {
    id: string;
    heading: string;
    summary: string;
    datasetId: string;
    config: DatAInsightsConfig;
}

const SCENARIOS: GaugeScenario[] = [
    {
        id: 'arc-target',
        heading: 'Value against a data-driven target',
        summary:
            'Default Arc gauge. The targetField sets the scale maximum from the aggregated quota instead of a guessed max, and the colors color the pointer by range.',
        datasetId: 'sales_persons',
        config: {
            componentType: 'Gauge',
            title: 'Sales YTD vs quota',
            description: 'Total year-to-date sales against the combined annual quota.',
            config: {
                gaugeType: 'Arc',
                valueField: 'SalesYTD',
                aggregate: 'Sum',
                targetField: 'SalesQuota',
                min: 0,
                max: 32_500_000,
                label: 'USD',
                colors: [
                    { from: 0, to: 16_000_000, color: '#ef5350' },
                    { from: 16_000_000, to: 28_000_000, color: '#ffb300' },
                    { from: 28_000_000, to: 40_000_000, color: '#43a047' }
                ]
            }
        }
    },
    {
        id: 'arc-half-circle',
        heading: 'Half circle',
        summary: 'A startAngle of 0 and an endAngle of 180 draw an arch over the top instead of the default sweep.',
        datasetId: 'support_tickets',
        config: {
            componentType: 'Gauge',
            title: 'Average resolution time',
            description: 'Mean hours to resolve a ticket.',
            config: {
                gaugeType: 'Arc',
                valueField: 'ResolutionHours',
                aggregate: 'Average',
                min: 0,
                max: 48,
                startAngle: 0,
                endAngle: 180,
                majorUnit: 12,
                minorUnit: 4,
                label: 'hours',
                colors: [
                    { from: 0, to: 24, color: '#43a047' },
                    { from: 24, to: 36, color: '#ffb300' },
                    { from: 36, to: 48, color: '#ef5350' }
                ]
            }
        }
    },
    {
        id: 'circular-track',
        heading: 'Custom track color and range size',
        summary: 'The trackColor tints the unfilled track and the rangeSize sets how thick the colored ring is.',
        datasetId: 'website_traffic',
        config: {
            componentType: 'Gauge',
            title: 'Conversions',
            description: 'Total conversions across all channels and devices.',
            config: {
                gaugeType: 'Circular',
                valueField: 'Conversions',
                aggregate: 'Sum',
                min: 0,
                max: 2000,
                trackColor: '#e8eaf6',
                rangeSize: 14,
                color: '#3f51b5',
                label: 'conversions'
            }
        }
    },
    {
        id: 'radial-dial',
        heading: 'Three-quarter dial',
        summary:
            'A startAngle of -45 and an endAngle of 225 leave a quarter opening at the bottom, with custom tick units.',
        datasetId: 'inventory_stock',
        config: {
            componentType: 'Gauge',
            title: 'Average unit cost',
            description: 'Mean cost per unit across the warehouse catalog.',
            config: {
                gaugeType: 'Radial',
                valueField: 'UnitCost',
                aggregate: 'Average',
                min: 0,
                max: 150,
                startAngle: -45,
                endAngle: 225,
                majorUnit: 25,
                minorUnit: 5,
                color: '#00897b',
                label: 'USD per unit'
            }
        }
    },
    {
        id: 'linear-vertical',
        heading: 'Vertical (default)',
        summary: 'Default Linear gauge with a bar indicator, colored ranges, and custom tick units.',
        datasetId: 'regional_sales',
        config: {
            componentType: 'Gauge',
            title: 'Regional revenue',
            description: 'Total revenue across all regions and months.',
            config: {
                gaugeType: 'Linear',
                valueField: 'revenue',
                aggregate: 'Sum',
                min: 0,
                max: 500_000,
                majorUnit: 100_000,
                minorUnit: 20_000,
                label: 'USD',
                colors: [
                    { from: 0, to: 200_000, color: '#ef5350' },
                    { from: 200_000, to: 400_000, color: '#ffb300' },
                    { from: 400_000, to: 500_000, color: '#43a047' }
                ]
            }
        }
    },
    {
        id: 'linear-horizontal',
        heading: 'Horizontal, mirrored, arrow pointer',
        summary:
            'The orientation is Horizontal, the mirror is on, and the pointerShape is Arrow. The gauge is scoped to one person with a filter and compared with the targetField.',
        datasetId: 'sales_persons',
        config: {
            componentType: 'Gauge',
            title: 'Amy Alberts: sales vs quota',
            description: 'Year-to-date sales of one representative against their own quota.',
            config: {
                gaugeType: 'Linear',
                valueField: 'SalesYTD',
                aggregate: 'Sum',
                targetField: 'SalesQuota',
                filter: { field: 'Name', operator: 'IsEqualTo', value: 'Amy Alberts', fieldType: 'String' },
                min: 0,
                max: 1_500_000,
                orientation: 'Horizontal',
                mirror: true,
                pointerShape: 'Arrow',
                color: '#5c6bc0',
                label: 'USD'
            }
        }
    },
    {
        id: 'arc-reverse',
        heading: 'Reversed scale',
        summary: 'The reverse option flips the scale direction, so the pointer grows from the right.',
        datasetId: 'inventory_stock',
        config: {
            componentType: 'Gauge',
            title: 'Units in stock',
            description: 'Total units across all warehouses on a reversed scale.',
            config: {
                gaugeType: 'Arc',
                valueField: 'UnitsInStock',
                aggregate: 'Sum',
                min: 0,
                max: 1200,
                reverse: true,
                majorUnit: 200,
                minorUnit: 50,
                color: '#8e24aa',
                label: 'units'
            }
        }
    }
];

const ScenarioComposer = ({ scenario }: { scenario: GaugeScenario }) => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([scenario.config]);
    const scenarioDatasets = React.useMemo(
        () => datasets.filter((dataset) => dataset.id === scenario.datasetId),
        [scenario.datasetId]
    );

    return (
        <DatAInsightsComposer
            datasets={scenarioDatasets}
            aiClient={aiClient}
            promptPlaceholder={`e.g. "Show ${scenario.config.title} as a gauge"`}
            refinePromptPlaceholder={'e.g. "Switch to a radial gauge" or "Change the color to blue"'}
            configs={configs}
            onConfigChange={(event) => setConfigs(event.values)}
            onConfirm={(event) => setConfigs(event.configs)}
            onDiscard={(event) => setConfigs(event.configs)}
            onRemove={() => setConfigs([])}
        />
    );
};

const sections: ConfigSection[] = ['Arc', 'Circular', 'Radial', 'Linear'].map(
    (gaugeType): ConfigSection => ({
        label: gaugeType,
        controls: [
            {
                type: 'radio',
                name: 'scenario',
                options: SCENARIOS.filter(
                    (item) => item.config.componentType === 'Gauge' && item.config.config.gaugeType === gaugeType
                ).map((item) => item.heading),
                defaultValue: SCENARIOS[0].heading
            }
        ]
    })
);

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

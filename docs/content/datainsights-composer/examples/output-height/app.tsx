import * as React from 'react';
import { Label } from '@progress/kendo-react-labels';
import { Button, ButtonGroup } from '@progress/kendo-react-buttons';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { NumericTextBox } from '@progress/kendo-react-inputs';
import type { DropDownListChangeEvent } from '@progress/kendo-react-dropdowns';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const HEIGHT_PRESETS = [250, 400, 600, 800];

interface HeightScenario {
    id: string;
    heading: string;
    summary: string;
    datasetId: string;
    config: DatAInsightsConfig;
}

const SCENARIOS: HeightScenario[] = [
    {
        id: 'grid',
        heading: 'Grid',
        summary: 'Rows beyond the height scroll inside the Grid.',
        datasetId: 'sales_orders',
        config: {
            componentType: 'Grid',
            title: 'Recent sales orders',
            description: 'Order totals by sales representative and territory.',
            config: {
                columns: [
                    { field: 'SalesOrderID', title: 'Sales Order ID' },
                    { field: 'OrderDate', title: 'Order Date' },
                    { field: 'Territory', title: 'Territory' },
                    { field: 'SalesPerson', title: 'Sales Representative' },
                    { field: 'TotalDue', title: 'Order Total (USD)' }
                ],
                sortable: true,
                filterMode: 'None',
                groupable: false,
                reorderable: false,
                resizable: true,
                groupDescriptors: [],
                sortDescriptors: [],
                filterDescriptors: [],
                pageSize: 10,
                scrollMode: 'Scrollable',
                showToolBar: false
            }
        }
    },
    {
        id: 'chart',
        heading: 'Chart',
        summary: 'The Chart redraws to fill the new height.',
        datasetId: 'regional_sales',
        config: {
            componentType: 'Chart',
            title: 'Revenue by region',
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
        id: 'gauge',
        heading: 'Gauge',
        summary: 'The Gauge scales with the height. A horizontal Linear gauge is capped, as it is a thin bar.',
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
                label: 'USD'
            }
        }
    }
];

const ScenarioComposer = ({ scenario }: { scenario: HeightScenario }) => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([{ ...scenario.config, height: 400 }]);
    const scenarioDatasets = React.useMemo(
        () => datasets.filter((dataset) => dataset.id === scenario.datasetId),
        [scenario.datasetId]
    );
    const height = configs[0]?.height ?? 400;

    const applyHeight = (value: number) => {
        if (!Number.isFinite(value) || value < 1) {
            return;
        }

        setConfigs((current) => current.map((config) => ({ ...config, height: Math.round(value) })));
    };

    return (
        <div>
            <div className="di-height-controls">
                <Label editorId={`output-height-${scenario.id}`}>Height (px)</Label>
                <NumericTextBox
                    id={`output-height-${scenario.id}`}
                    min={1}
                    step={50}
                    format="n0"
                    value={height}
                    onChange={(event) => applyHeight(event.value ?? NaN)}
                />
                <ButtonGroup>
                    {HEIGHT_PRESETS.map((preset) => (
                        <Button
                            key={preset}
                            togglable={true}
                            selected={height === preset}
                            onClick={() => applyHeight(preset)}
                        >
                            {preset}
                        </Button>
                    ))}
                </ButtonGroup>
            </div>
            <DatAInsightsComposer
                datasets={scenarioDatasets}
                aiClient={aiClient}
                configs={configs}
                onConfigChange={(event) => setConfigs(event.values)}
                onConfirm={(event) => setConfigs(event.configs)}
                onDiscard={(event) => setConfigs(event.configs)}
                onRemove={() => setConfigs([])}
            />
        </div>
    );
};

const App = () => {
    const [scenario, setScenario] = React.useState(SCENARIOS[0]);

    return (
        <div>
            <div className="di-control">
                <Label editorId="output-height-scenario">Component</Label>
                <DropDownList
                    id="output-height-scenario"
                    data={SCENARIOS}
                    textField="heading"
                    dataItemKey="id"
                    value={scenario}
                    onChange={(event: DropDownListChangeEvent) => setScenario(event.value)}
                />
                <p className="di-hint">
                    {scenario.summary} Change the height with the controls, or refine with a prompt such as &ldquo;make
                    it 700px tall&rdquo;.
                </p>
            </div>
            <ScenarioComposer key={scenario.id} scenario={scenario} />
        </div>
    );
};

export default App;

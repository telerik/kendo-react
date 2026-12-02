import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { aiClient } from './ai-client';
import { datasets } from './data';

const demoDatasets = datasets.filter((dataset) => dataset.id === 'sales_orders');

const initialConfigs: DatAInsightsConfig[] = [
    {
        componentType: 'Grid',
        title: 'Orders in Atlantis',
        description: 'Orders from a territory that has no data.',
        config: {
            columns: [
                { field: 'SalesOrderID', title: 'Sales Order ID' },
                { field: 'Territory', title: 'Territory' },
                { field: 'TotalDue', title: 'Order Total (USD)' }
            ],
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
            dataset: {
                filter: {
                    field: 'Territory',
                    operator: 'IsEqualTo',
                    value: 'Atlantis',
                    fieldType: 'String'
                }
            }
        }
    }
];

const App = () => {
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>(initialConfigs);

    return (
        <DatAInsightsComposer
            datasets={demoDatasets}
            aiClient={aiClient}
            configs={configs}
            onConfigChange={(event) => setConfigs(event.values)}
            onConfirm={(event) => setConfigs(event.configs)}
            onDiscard={(event) => setConfigs(event.configs)}
            onRemove={() => setConfigs([])}
        />
    );
};

export default App;

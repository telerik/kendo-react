import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { useConfigurator, useConfiguratorContext } from '@docs-shared/configurator';
import type { ConfigSection } from '@docs-shared/configurator';
import { aiClient } from './ai-client';
import { datasets } from './data';
import './styles.css';

const INITIAL_CONFIGS: DatAInsightsConfig[] = [
    {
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
];

const sections: ConfigSection[] = [
    {
        label: 'Options',
        controls: [
            { type: 'switch', name: 'disabled', label: 'Disabled', defaultValue: true },
            { type: 'switch', name: 'report', label: 'Show report', defaultValue: true }
        ]
    }
];

const App = () => {
    const config = useConfigurator({ sections });
    const { setValue } = useConfiguratorContext();
    const hasReport = config.report ?? true;
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>(INITIAL_CONFIGS);

    React.useEffect(() => {
        setConfigs(hasReport ? INITIAL_CONFIGS : []);
    }, [hasReport]);

    return (
        <div className="di-disabled-demo">
            <DatAInsightsComposer
                datasets={datasets}
                aiClient={aiClient}
                configs={configs}
                defaultEditing={true}
                promptPlaceholder='e.g. "Show the sales YTD by territory as a bar chart"'
                refinePromptPlaceholder='e.g. "Switch to a radial gauge" or "Change the color to blue"'
                disabled={config.disabled ?? true}
                onConfigChange={(event) => setConfigs(event.values)}
                onConfirm={(event) => setConfigs(event.configs)}
                onDiscard={(event) => setConfigs(event.configs)}
                onRemove={() => {
                    setConfigs([]);
                    setValue('report', false);
                }}
            />
        </div>
    );
};

export default App;

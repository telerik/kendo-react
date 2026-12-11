import * as React from 'react';
import { DatAInsightsComposer } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig } from '@progress/kendo-react-datainsights-composer';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import type { DropDownListChangeEvent } from '@progress/kendo-react-dropdowns';
import { aiClient } from './ai-client';
import { DashboardCharts } from './dashboard-charts';
import {
    currencyFormat,
    DATASET_ID,
    getDashboard,
    getTargets,
    numberFormat,
    periods,
    reportDataset,
    targetsDataset
} from './dashboard-data';
import type { Period } from './dashboard-data';
import { OrdersGrid } from './orders-grid';
import './styles.css';

const datasets = [reportDataset, targetsDataset];

const App = () => {
    const [period, setPeriod] = React.useState<Period>(periods[0]);
    const [configs, setConfigs] = React.useState<DatAInsightsConfig[]>([]);
    const [datasetId, setDatasetId] = React.useState(DATASET_ID);
    const [prompt, setPrompt] = React.useState('');
    const [editing, setEditing] = React.useState(true);
    const mainRef = React.useRef<HTMLElement>(null);
    const dashboard = React.useMemo(() => getDashboard(period), [period]);
    const targets = React.useMemo(() => getTargets(period), [period]);

    React.useLayoutEffect(() => {
        if (document.activeElement === document.body) {
            mainRef.current?.focus({ preventScroll: true });
        }
    }, []);

    const kpiCards = [
        { label: 'Total Revenue', value: currencyFormat.format(dashboard.totalRevenue), hint: period.text },
        {
            label: 'Total Orders',
            value: numberFormat.format(dashboard.totalOrders),
            hint: 'Excludes cancelled and returned'
        },
        {
            label: 'Average Order Value',
            value: currencyFormat.format(dashboard.averageOrderValue),
            hint: 'Revenue per order'
        },
        {
            label: 'Revenue Growth',
            value: `${dashboard.growth >= 0 ? '+' : ''}${(dashboard.growth * 100).toFixed(1)}%`,
            hint: dashboard.growthHint,
            trend: dashboard.growth >= 0 ? 'up' : 'down'
        },
        {
            label: 'Target Attainment',
            value: `${(targets.attainment * 100).toFixed(1)}%`,
            hint: `${currencyFormat.format(targets.actual)} of ${currencyFormat.format(targets.target)}`,
            trend: targets.attainment >= 1 ? 'up' : 'down'
        },
        {
            label: 'Units Sold',
            value: numberFormat.format(dashboard.unitsSold),
            hint: 'Across all products'
        },
        {
            label: 'Cancelled & Returned',
            value: `${(dashboard.lostRate * 100).toFixed(1)}%`,
            hint: 'Share of all orders'
        }
    ];

    return (
        <main className="sales-demo" ref={mainRef} tabIndex={-1}>
            <header className="sales-demo-header">
                <div>
                    <p className="sales-demo-kicker">SALES PERFORMANCE</p>
                    <h1>Sales dashboard</h1>
                </div>
                <label className="sales-demo-period">
                    <span>Period</span>
                    <DropDownList
                        data={periods}
                        textField="text"
                        dataItemKey="text"
                        value={period}
                        onChange={(event: DropDownListChangeEvent) => setPeriod(event.value as Period)}
                    />
                </label>
            </header>

            <section className="sales-demo-kpis" aria-label="Key performance indicators">
                {kpiCards.map((card) => (
                    <div className="sales-demo-kpi" key={card.label}>
                        <span className="sales-demo-kpi-label">{card.label}</span>
                        <strong
                            className={
                                card.trend
                                    ? `sales-demo-kpi-value sales-demo-kpi-${card.trend}`
                                    : 'sales-demo-kpi-value'
                            }
                        >
                            {card.value}
                        </strong>
                        <span className="sales-demo-kpi-hint">{card.hint}</span>
                    </div>
                ))}
            </section>

            <DashboardCharts dashboard={dashboard} targets={targets} />

            <section className="sales-demo-panel">
                <h2>Recent Orders</h2>
                <OrdersGrid orders={dashboard.orders} />
            </section>

            <section className="sales-demo-explore" aria-labelledby="sales-demo-explore-title">
                <h2 id="sales-demo-explore-title">Explore Your Data</h2>
                <p className="sales-demo-intro">
                    Have a question the dashboard does not answer? Ask the data and refine the result.
                </p>
                <div className="sales-demo-explore-card">
                    <DatAInsightsComposer
                        datasets={datasets}
                        configs={configs}
                        datasetId={datasetId}
                        onDatasetResolve={(event) => setDatasetId(event.datasetId)}
                        onConfigChange={(event) => {
                            setConfigs(event.values);
                            if (
                                (event.origin === 'generate' || event.origin === 'refine') &&
                                event.prompt !== undefined
                            ) {
                                setPrompt(event.prompt);
                            }
                        }}
                        onRemove={() => setConfigs([])}
                        prompt={prompt}
                        onPromptChange={(event) => setPrompt(event.value)}
                        editing={editing}
                        onEditingChange={(event) => setEditing(event.editing)}
                        aiClient={aiClient}
                    />
                </div>
            </section>
        </main>
    );
};

export default App;

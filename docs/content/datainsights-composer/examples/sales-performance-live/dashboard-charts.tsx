import * as React from 'react';
import {
    Chart,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartLegend,
    ChartSeries,
    ChartSeriesItem,
    ChartTooltip,
    ChartValueAxis,
    ChartValueAxisItem
} from '@progress/kendo-react-charts';
import type { getDashboard, getTargets } from './dashboard-data';

interface DashboardChartsProps {
    dashboard: ReturnType<typeof getDashboard>;
    targets: ReturnType<typeof getTargets>;
}

// Memoized so unrelated state changes (grid paging, Composer prompt) do not re-render the charts.
export const DashboardCharts = React.memo(({ dashboard, targets }: DashboardChartsProps) => (
    <>
        <section className="sales-demo-charts">
            <div className="sales-demo-panel">
                <h2>Revenue Over Time</h2>
                <Chart style={{ height: 320 }}>
                    <ChartLegend visible={false} />
                    <ChartCategoryAxis>
                        <ChartCategoryAxisItem
                            categories={dashboard.monthly.map((item) => item.month)}
                            labels={{ rotation: 'auto' }}
                        />
                    </ChartCategoryAxis>
                    <ChartValueAxis>
                        <ChartValueAxisItem labels={{ format: 'c0' }} />
                    </ChartValueAxis>
                    <ChartSeries>
                        <ChartSeriesItem
                            type="line"
                            name="Revenue"
                            data={dashboard.monthly.map((item) => item.revenue)}
                            color="#3d57d8"
                            markers={{ visible: false }}
                        />
                    </ChartSeries>
                    <ChartTooltip format="{0:c0}" />
                </Chart>
            </div>
            <div className="sales-demo-panel">
                <h2>Sales by Region</h2>
                <Chart style={{ height: 320 }}>
                    <ChartLegend position="bottom" />
                    <ChartSeries>
                        <ChartSeriesItem
                            type="donut"
                            data={dashboard.regions}
                            field="revenue"
                            categoryField="region"
                            colorField="color"
                        />
                    </ChartSeries>
                    <ChartTooltip format="{0:c0}" />
                </Chart>
            </div>
        </section>

        <section className="sales-demo-charts sales-demo-charts-thirds">
            <div className="sales-demo-panel">
                <h2>Top Products</h2>
                <Chart style={{ height: 300 }}>
                    <ChartLegend visible={false} />
                    <ChartCategoryAxis>
                        <ChartCategoryAxisItem
                            categories={dashboard.topProducts.map((item) => item.product)}
                            majorGridLines={{ visible: false }}
                        />
                    </ChartCategoryAxis>
                    <ChartValueAxis>
                        <ChartValueAxisItem
                            visible={false}
                            min={0}
                            max={(dashboard.topProducts[0]?.revenue ?? 0) * 1.3}
                            majorGridLines={{ visible: false }}
                        />
                    </ChartValueAxis>
                    <ChartSeries>
                        <ChartSeriesItem
                            type="bar"
                            name="Revenue"
                            data={dashboard.topProducts.map((item) => item.revenue)}
                            color="#3d57d8"
                            gap={0.6}
                            labels={{ visible: true, format: 'c0' }}
                        />
                    </ChartSeries>
                    <ChartTooltip format="{0:c0}" />
                </Chart>
            </div>
            <div className="sales-demo-panel">
                <h2>Orders per Month</h2>
                <Chart style={{ height: 300 }}>
                    <ChartLegend visible={false} />
                    <ChartCategoryAxis>
                        <ChartCategoryAxisItem
                            categories={dashboard.monthly.map((item) => item.month)}
                            labels={{ rotation: 'auto', step: 2 }}
                        />
                    </ChartCategoryAxis>
                    <ChartSeries>
                        <ChartSeriesItem
                            type="column"
                            name="Orders"
                            data={dashboard.monthly.map((item) => item.orders)}
                            color="#43c6b6"
                            gap={0.4}
                        />
                    </ChartSeries>
                    <ChartTooltip />
                </Chart>
            </div>
            <div className="sales-demo-panel">
                <h2>Orders by Status</h2>
                <Chart style={{ height: 300 }}>
                    <ChartLegend position="bottom" />
                    <ChartSeries>
                        <ChartSeriesItem
                            type="donut"
                            data={dashboard.statuses}
                            field="orders"
                            categoryField="status"
                            colorField="color"
                        />
                    </ChartSeries>
                    <ChartTooltip />
                </Chart>
            </div>
        </section>

        <section className="sales-demo-charts">
            <div className="sales-demo-panel">
                <h2>Target vs. Actual Revenue</h2>
                <Chart style={{ height: 320 }}>
                    <ChartLegend position="bottom" />
                    <ChartCategoryAxis>
                        <ChartCategoryAxisItem
                            categories={targets.quarters.map((item) => item.quarter)}
                            majorGridLines={{ visible: false }}
                        />
                    </ChartCategoryAxis>
                    <ChartValueAxis>
                        <ChartValueAxisItem labels={{ format: 'c0' }} />
                    </ChartValueAxis>
                    <ChartSeries>
                        <ChartSeriesItem
                            type="column"
                            name="Target"
                            data={targets.quarters.map((item) => item.target)}
                            color="#9cc7f5"
                            gap={0.5}
                        />
                        <ChartSeriesItem
                            type="column"
                            name="Actual"
                            data={targets.quarters.map((item) => item.actual)}
                            color="#282f89"
                        />
                    </ChartSeries>
                    <ChartTooltip format="{0:c0}" />
                </Chart>
            </div>
            <div className="sales-demo-panel">
                <h2>Target Attainment by Region</h2>
                <Chart style={{ height: 320 }}>
                    <ChartLegend visible={false} />
                    <ChartCategoryAxis>
                        <ChartCategoryAxisItem
                            categories={targets.regions.map((item) => item.region)}
                            majorGridLines={{ visible: false }}
                        />
                    </ChartCategoryAxis>
                    <ChartValueAxis>
                        <ChartValueAxisItem
                            visible={false}
                            min={0}
                            max={Math.max(120, ...targets.regions.map((item) => item.attainment)) * 1.25}
                            majorGridLines={{ visible: false }}
                        />
                    </ChartValueAxis>
                    <ChartSeries>
                        <ChartSeriesItem
                            type="bar"
                            name="Attainment"
                            data={targets.regions}
                            field="attainment"
                            colorField="color"
                            gap={0.6}
                            labels={{ visible: true, format: '{0:n1}%' }}
                        />
                    </ChartSeries>
                    <ChartTooltip format="{0:n1}%" />
                </Chart>
            </div>
        </section>
    </>
));

DashboardCharts.displayName = 'DashboardCharts';

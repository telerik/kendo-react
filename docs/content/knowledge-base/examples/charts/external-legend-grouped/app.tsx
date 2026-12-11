import * as React from 'react';
import {
    Chart,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartLegend,
    ChartSeries,
    ChartSeriesItem
} from '@progress/kendo-react-charts';
import { Button } from '@progress/kendo-react-buttons';

type SeriesType = 'line' | 'area';

interface SeriesConfig {
    name: string;
    type: SeriesType;
    color: string;
    data: number[];
    visible: boolean;
}

const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

const initialSeries: SeriesConfig[] = [
    { name: 'Revenue', type: 'line', color: '#1f77b4', data: [42, 48, 45, 53, 58, 61], visible: true },
    { name: 'Costs', type: 'line', color: '#d62728', data: [30, 33, 35, 34, 38, 40], visible: true },
    { name: 'Online', type: 'area', color: '#2ca02c', data: [18, 21, 20, 25, 27, 30], visible: true },
    { name: 'In store', type: 'area', color: '#9467bd', data: [12, 14, 13, 15, 16, 18], visible: true }
];

const legendRows: { type: SeriesType; label: string }[] = [
    { type: 'line', label: 'Line series' },
    { type: 'area', label: 'Area series' }
];

const rowStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '88px repeat(2, minmax(0, 112px))',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8
};
const rowLabelStyle: React.CSSProperties = { fontWeight: 600 };

const ChartView = React.memo(({ series }: { series: SeriesConfig[] }) => (
    <Chart style={{ height: 320 }}>
        <ChartLegend visible={false} />
        <ChartCategoryAxis>
            <ChartCategoryAxisItem categories={categories} />
        </ChartCategoryAxis>
        <ChartSeries>
            {series.map((item) => (
                <ChartSeriesItem
                    key={item.name}
                    type={item.type}
                    name={item.name}
                    data={item.data}
                    color={item.color}
                    visible={item.visible}
                    opacity={item.type === 'area' ? 0.6 : undefined}
                />
            ))}
        </ChartSeries>
    </Chart>
));

const App = () => {
    const [series, setSeries] = React.useState<SeriesConfig[]>(initialSeries);

    const toggleSeries = (name: string) => {
        setSeries((current) =>
            current.map((item) => (item.name === name ? { ...item, visible: !item.visible } : item))
        );
    };

    return (
        <div>
            <div aria-label="Chart legend" role="group">
                {legendRows.map((row) => (
                    <div key={row.type} role="group" aria-labelledby={`legend-row-${row.type}`} style={rowStyle}>
                        <span id={`legend-row-${row.type}`} style={rowLabelStyle}>
                            {row.label}
                        </span>
                        {series
                            .filter((item) => item.type === row.type)
                            .map((item) => (
                                <Button
                                    key={item.name}
                                    togglable={true}
                                    selected={item.visible}
                                    fillMode="flat"
                                    onClick={() => toggleSeries(item.name)}
                                    style={{ opacity: item.visible ? 1 : 0.5, justifyContent: 'flex-start' }}
                                >
                                    <span
                                        aria-hidden="true"
                                        style={{
                                            display: 'inline-block',
                                            width: 12,
                                            height: 12,
                                            marginInlineEnd: 6,
                                            backgroundColor: item.color
                                        }}
                                    />
                                    {item.name}
                                </Button>
                            ))}
                    </div>
                ))}
            </div>
            <ChartView series={series} />
        </div>
    );
};

export default App;

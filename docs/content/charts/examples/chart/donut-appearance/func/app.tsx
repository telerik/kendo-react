import * as React from 'react';

import { Chart, ChartLegend, ChartSeries, ChartSeriesItem, ChartSeriesLabels } from '@progress/kendo-react-charts';

const data = [
    { kind: 'Renewables', share: 42, color: '#006b54' },
    { kind: 'Nuclear', share: 23, color: '#a63d00' },
    { kind: 'Coal', share: 18, color: '#6b3fa0' },
    { kind: 'Gas', share: 17, color: '#0058e9' }
];

const labelContent = (event) => `${event.category}: ${event.value}%`;

const App = () => (
    <Chart>
        <ChartLegend position="right" orientation="vertical" />
        <ChartSeries>
            <ChartSeriesItem
                type="donut"
                data={data}
                categoryField="kind"
                field="share"
                colorField="color"
                holeSize={65}
                startAngle={45}
                padding={24}
                opacity={0.9}
                border={{ color: '#ffffff', width: 2 }}
                overlay={{ gradient: 'sharpBevel' }}
                tooltip={{ visible: true }}
            >
                <ChartSeriesLabels color="#ffffff" background="none" content={labelContent} />
            </ChartSeriesItem>
        </ChartSeries>
    </Chart>
);

export default App;

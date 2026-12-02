import * as React from 'react';

import {
    Chart,
    ChartOptions,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartSeries,
    ChartSeriesItem
} from '@progress/kendo-react-charts';

const chartOptions: ChartOptions = {
    title: { text: 'Sample Chart' },
    legend: { position: 'top' }
};

const ChartContainer = () => (
    <Chart options={chartOptions}>
        <ChartCategoryAxis>
            <ChartCategoryAxisItem categories={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} />
        </ChartCategoryAxis>
        <ChartSeries>
            <ChartSeriesItem name="Apples" type="line" data={[1, 2, 3, 4, 5, 6]} />
        </ChartSeries>
    </Chart>
);

export default ChartContainer;

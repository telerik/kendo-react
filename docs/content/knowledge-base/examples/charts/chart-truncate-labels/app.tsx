import * as React from 'react';
import {
    Chart,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartSeries,
    ChartSeriesItem
} from '@progress/kendo-react-charts';

const categories = ['Northwest Distribution', 'Central Fulfillment', 'Southeast Logistics', 'West Coast Returns'];

const truncateLabel = (value: string): string => (value.length > 12 ? `${value.slice(0, 12)}...` : value);

const App = () => (
    <Chart>
        <ChartCategoryAxis>
            <ChartCategoryAxisItem
                categories={categories}
                labels={{ content: (event) => truncateLabel(String(event.value)) }}
            />
        </ChartCategoryAxis>
        <ChartSeries>
            <ChartSeriesItem type="column" data={[128, 96, 152, 74]} />
        </ChartSeries>
    </Chart>
);

export default App;

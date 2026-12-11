import * as React from 'react';
import {
    Chart,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartLegend,
    ChartSeries,
    ChartSeriesItem,
    ChartTooltip
} from '@progress/kendo-react-charts';

const categories: string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const sales: number[] = [120, 150, 135, 170, 160, 190];

const target = { category: 'Mar', value: 150 };

const extendFrom = (startCategory: string, value: number): (number | null)[] => {
    const startIndex = categories.indexOf(startCategory);
    return categories.map((_, index) => (startIndex !== -1 && index >= startIndex ? value : null));
};

const targetData = extendFrom(target.category, target.value);

const ChartContainer = () => (
    <Chart>
        <ChartLegend position="top" orientation="horizontal" />
        <ChartTooltip />

        <ChartCategoryAxis>
            <ChartCategoryAxisItem categories={categories} />
        </ChartCategoryAxis>

        <ChartSeries>
            <ChartSeriesItem type="line" name="Sales" data={sales} />
            <ChartSeriesItem
                type="line"
                name="Target (set in Mar)"
                data={targetData}
                dashType="dash"
                markers={{ visible: false }}
            />
        </ChartSeries>
    </Chart>
);

export default ChartContainer;

import * as React from 'react';

import {
    Chart,
    ChartTitle,
    ChartLegend,
    ChartTooltip,
    ChartSeries,
    ChartSeriesItem,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    HighlightToggleArgs,
    SeriesHighlight
} from '@progress/kendo-react-charts';

const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
const lastCategory = categories[categories.length - 1];

const noHighlight: SeriesHighlight = { visible: false };

const lastPointHighlight: SeriesHighlight = {
    toggle: (e: HighlightToggleArgs) => {
        if (e.category === lastCategory) {
            e.preventDefault();
        }
    }
};

const ChartContainer = () => (
    <Chart>
        <ChartTitle text="Units sold" />
        <ChartLegend position="top" orientation="horizontal" />
        <ChartTooltip />

        <ChartCategoryAxis>
            <ChartCategoryAxisItem categories={categories} />
        </ChartCategoryAxis>

        <ChartSeries>
            <ChartSeriesItem
                type="line"
                data={[123, 276, 310, 212, 240, 156, 98]}
                name="No hover highlight"
                highlight={noHighlight}
            />
            <ChartSeriesItem
                type="line"
                data={[165, 210, 287, 144, 190, 167, 212]}
                name="No hover highlight on Jul"
                highlight={lastPointHighlight}
            />
        </ChartSeries>
    </Chart>
);

export default ChartContainer;

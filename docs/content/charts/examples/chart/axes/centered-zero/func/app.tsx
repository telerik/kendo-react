import * as React from 'react';

import {
    Chart,
    ChartTitle,
    ChartLegend,
    ChartSeries,
    ChartSeriesItem,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartValueAxis,
    ChartValueAxisItem
} from '@progress/kendo-react-charts';

const categories = ['Q1', 'Q2', 'Q3', 'Q4'];

const profit: (number | null)[] = [120, -45, 310, 85];
const forecast: (number | null)[] = [90, 20, 150, null];

const DIVISIONS_PER_SIDE = 4;
const FALLBACK_LIMIT = 1;

const getSymmetricRange = (...series: (number | null)[][]) => {
    const values = ([] as (number | null)[]).concat(...series).filter((value): value is number => typeof value === 'number' && isFinite(value));
    const maxAbs = values.length ? Math.max(...values.map(Math.abs)) : 0;

    if (maxAbs === 0) {
        return { min: -FALLBACK_LIMIT, max: FALLBACK_LIMIT, majorUnit: FALLBACK_LIMIT / DIVISIONS_PER_SIDE };
    }

    const magnitude = Math.pow(10, Math.floor(Math.log10(maxAbs)));
    const limit = Math.ceil(maxAbs / magnitude) * magnitude;

    return { min: -limit, max: limit, majorUnit: limit / DIVISIONS_PER_SIDE };
};

const ChartContainer = () => {
    const range = React.useMemo(() => getSymmetricRange(profit, forecast), []);

    return (
        <Chart>
            <ChartTitle text="Profit (thousands)" />
            <ChartLegend position="bottom" />
            <ChartCategoryAxis>
                <ChartCategoryAxisItem categories={categories} />
            </ChartCategoryAxis>
            <ChartValueAxis>
                <ChartValueAxisItem min={range.min} max={range.max} majorUnit={range.majorUnit} />
            </ChartValueAxis>
            <ChartSeries>
                <ChartSeriesItem type="column" data={profit} name="Profit" />
                <ChartSeriesItem type="line" data={forecast} name="Forecast" />
            </ChartSeries>
        </Chart>
    );
};

export default ChartContainer;

import * as React from 'react';

import {
    Chart,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartSeries,
    ChartSeriesItem
} from '@progress/kendo-react-charts';

const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
const data = [41, 49, 56, 42, 54, 47, 60];

const App = () => {
    const gradientId = React.useId().replace(/:/g, '');

    return (
        <div style={{ position: 'relative' }}>
            <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3171f4" stopOpacity="0.5" />
                        <stop offset="55%" stopColor="#3171f4" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#3171f4" stopOpacity="0" />
                    </linearGradient>
                </defs>
            </svg>
            <Chart>
                <ChartCategoryAxis>
                    <ChartCategoryAxisItem categories={categories} />
                </ChartCategoryAxis>
                <ChartSeries>
                    <ChartSeriesItem
                        type="area"
                        data={data}
                        name="OEE"
                        color={`url(#${gradientId})`}
                        line={{ color: '#3171f4', width: 2 }}
                        markers={{ visible: false }}
                    />
                </ChartSeries>
            </Chart>
        </div>
    );
};

export default App;

import React from 'react';

import {
    Chart,
    ChartSeries,
    ChartSeriesItem,
    ChartCategoryAxis,
    ChartCategoryAxisItem,
    ChartTitle,
    ChartLegend
} from '@progress/kendo-react-charts';
import { Button } from '@progress/kendo-react-buttons';

const categories = [2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009];
const seriesData = [
    {
        name: 'India',
        data: [3.907, 7.943, 7.848, 9.284, 9.263, 9.801, 3.89, 8.238],
        visible: true,
        color: 'red'
    },
    {
        name: 'Russian Federation',
        data: [4.743, 7.295, 7.175, 6.376, 8.153, 8.535, 5.247, -7.832],
        visible: true,
        color: 'blue'
    },
    {
        name: 'Germany',
        data: [0.01, -0.375, 1.161, 0.684, 3.7, 3.269, 1.083, -5.127],
        visible: true,
        color: 'green'
    },
    {
        name: 'World',
        data: [1.988, 2.733, 3.994, 3.464, 4.001, 3.939, 1.333, -2.245],
        visible: true,
        color: 'pink'
    }
];

const ChartContainer = () => {
    const [series, setSeries] = React.useState(seriesData);

    const toggleSeries = (name) => {
        setSeries((current) =>
            current.map((item) => (item.name === name ? { ...item, visible: !item.visible } : item))
        );
    };

    const legendStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8
    };

    return (
        <div>
            <Chart>
                <ChartTitle text="Gross domestic product growth GDP annual" />
                <ChartLegend visible={false} />
                <ChartCategoryAxis>
                    <ChartCategoryAxisItem categories={categories} startAngle={45} />
                </ChartCategoryAxis>
                <ChartSeries>
                    {series.map((item, idx) => {
                        return (
                            <ChartSeriesItem
                                key={item.name}
                                type="column"
                                data={item.data}
                                name={item.name}
                                visible={item.visible}
                                color={item.color}
                            />
                        );
                    })}
                </ChartSeries>
            </Chart>
            <div aria-label="Chart legend" role="group" style={legendStyle}>
                {series.map((item) => (
                    <Button
                        key={item.name}
                        togglable={true}
                        selected={item.visible}
                        fillMode="flat"
                        onClick={() => toggleSeries(item.name)}
                        style={{ opacity: item.visible ? 1 : 0.5, justifyContent: 'flex-start', minWidth: 0 }}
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
        </div>
    );
};

export default ChartContainer;

import * as React from 'react';

import { Chart, ChartOptions } from '@progress/kendo-react-charts';

interface SalesData {
    month: string;
    northAmerica: number;
    europe: number;
    asiaPacific: number;
}

const salesData: SalesData[] = [
    { month: 'Jan', northAmerica: 125000, europe: 98000, asiaPacific: 87000 },
    { month: 'Feb', northAmerica: 132000, europe: 102000, asiaPacific: 91000 },
    { month: 'Mar', northAmerica: 145000, europe: 115000, asiaPacific: 98000 },
    { month: 'Apr', northAmerica: 138000, europe: 108000, asiaPacific: 94000 },
    { month: 'May', northAmerica: 152000, europe: 121000, asiaPacific: 103000 },
    { month: 'Jun', northAmerica: 165000, europe: 130000, asiaPacific: 110000 },
    { month: 'Jul', northAmerica: 178000, europe: 142000, asiaPacific: 118000 },
    { month: 'Aug', northAmerica: 171000, europe: 135000, asiaPacific: 115000 },
    { month: 'Sep', northAmerica: 183000, europe: 148000, asiaPacific: 125000 },
    { month: 'Oct', northAmerica: 195000, europe: 156000, asiaPacific: 132000 },
    { month: 'Nov', northAmerica: 208000, europe: 167000, asiaPacific: 141000 },
    { month: 'Dec', northAmerica: 225000, europe: 180000, asiaPacific: 155000 }
];

const chartOptions: ChartOptions = {
    title: {
        text: 'Regional Sales Performance 2024',
        font: '20px Arial, sans-serif',
        color: '#2c3e50',
        padding: {
            bottom: 10
        }
    },

    legend: {
        position: 'bottom',
        labels: {
            font: '12px Arial, sans-serif',
            color: '#34495e'
        },
        padding: {
            top: 10
        }
    },

    series: [
        {
            type: 'line',
            name: 'North America',
            data: salesData,
            field: 'northAmerica',
            categoryField: 'month',
            color: '#3498db',
            markers: {
                visible: true,
                size: 6,
                background: '#3498db',
                border: {
                    width: 2,
                    color: '#ffffff'
                }
            },
            tooltip: {
                visible: true
            },
            labels: {
                visible: false
            }
        },
        {
            type: 'line',
            name: 'Europe',
            data: salesData,
            field: 'europe',
            categoryField: 'month',
            color: '#2ecc71',
            markers: {
                visible: true,
                size: 6,
                background: '#2ecc71',
                border: {
                    width: 2,
                    color: '#ffffff'
                }
            },
            tooltip: {
                visible: true
            },
            labels: {
                visible: false
            }
        },
        {
            type: 'line',
            name: 'Asia Pacific',
            data: salesData,
            field: 'asiaPacific',
            categoryField: 'month',
            color: '#e74c3c',
            markers: {
                visible: true,
                size: 6,
                background: '#e74c3c',
                border: {
                    width: 2,
                    color: '#ffffff'
                }
            },
            tooltip: {
                visible: true
            },
            labels: {
                visible: false
            }
        }
    ],

    categoryAxis: {
        categories: salesData.map((item) => item.month),
        majorGridLines: {
            visible: false
        },
        labels: {
            rotation: 0,
            font: '11px Arial, sans-serif',
            color: '#7f8c8d'
        },
        line: {
            visible: true,
            color: '#bdc3c7'
        }
    },

    valueAxis: {
        title: {
            text: 'Revenue ($)',
            font: '13px Arial, sans-serif',
            color: '#34495e'
        },
        labels: {
            format: '${0:N0}',
            font: '11px Arial, sans-serif',
            color: '#7f8c8d'
        },
        majorGridLines: {
            visible: true,
            color: '#ecf0f1'
        },
        line: {
            visible: false
        },
        min: 0,
        max: 250000
    },

    tooltip: {
        visible: true,
        shared: true,
        format: '{0}: ${1:N0}',
        background: '#2c3e50',
        color: '#ffffff',
        border: {
            width: 0
        },
        padding: {
            top: 8,
            right: 12,
            bottom: 8,
            left: 12
        }
    }
};

const ChartContainer = () => <Chart options={chartOptions} />;

export default ChartContainer;

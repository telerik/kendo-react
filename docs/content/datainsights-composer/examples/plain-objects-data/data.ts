import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

// Plain objects, for example, parsed from a JSON response.
export const salesData = JSON.parse(`[
    { "Month": "January", "Region": "Europe", "Revenue": 12000 },
    { "Month": "January", "Region": "North America", "Revenue": 16500 },
    { "Month": "February", "Region": "Europe", "Revenue": 14500 },
    { "Month": "February", "Region": "North America", "Revenue": 15200 },
    { "Month": "March", "Region": "Europe", "Revenue": 13800 },
    { "Month": "March", "Region": "North America", "Revenue": 17900 },
    { "Month": "April", "Region": "Europe", "Revenue": 15100 },
    { "Month": "April", "Region": "North America", "Revenue": 18300 }
]`) as object[];

export const datasets: DatasetDescriptor[] = [
    {
        id: 'monthly-sales',
        label: 'Monthly sales',
        description: 'Monthly revenue by region',
        fields: [
            { name: 'Month', type: 'string', description: 'Calendar month of the sales revenue' },
            { name: 'Region', type: 'string', description: 'Sales region of the customer' },
            { name: 'Revenue', type: 'number', description: 'Revenue in USD' }
        ],
        data: salesData
    }
];

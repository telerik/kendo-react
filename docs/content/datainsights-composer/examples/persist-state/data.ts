import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasets: DatasetDescriptor[] = [
    {
        id: 'monthly-sales',
        label: 'Monthly sales',
        description: 'Monthly revenue by region',
        fields: [
            { name: 'month', type: 'string', label: 'Month', description: 'Calendar month of the sales revenue' },
            { name: 'region', type: 'string', label: 'Region', description: 'Sales region where the revenue was earned' },
            { name: 'revenue', type: 'number', label: 'Revenue', description: 'Revenue in USD' }
        ],
        data: [
            { month: 'January', region: 'Europe', revenue: 12000 },
            { month: 'January', region: 'North America', revenue: 16500 },
            { month: 'February', region: 'Europe', revenue: 14500 },
            { month: 'February', region: 'North America', revenue: 15200 },
            { month: 'March', region: 'Europe', revenue: 13800 },
            { month: 'March', region: 'North America', revenue: 17900 }
        ]
    }
];

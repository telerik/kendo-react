import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasets: DatasetDescriptor[] = [
    {
        id: 'regional_sales',
        label: 'Regional Sales',
        description: 'Monthly product revenue and units sold, broken down by region and category.',
        fields: [
            { name: 'region', type: 'string', label: 'Region', description: 'Sales region where the revenue was earned' },
            { name: 'product', type: 'string', label: 'Product', description: 'Name of the product sold' },
            { name: 'category', type: 'string', label: 'Category', description: 'Product category of the sold item' },
            { name: 'month', type: 'string', label: 'Month', description: 'Calendar month of the sales revenue' },
            { name: 'revenue', type: 'number', label: 'Revenue', description: 'Revenue in USD' },
            { name: 'unitsSold', type: 'number', label: 'Units Sold', description: 'Number of product units sold during the month' }
        ],
        data: [
            {
                region: 'West',
                product: 'Aria Desk',
                category: 'Furniture',
                month: 'Jan',
                revenue: 42000,
                unitsSold: 210
            },
            {
                region: 'West',
                product: 'Aria Desk',
                category: 'Furniture',
                month: 'Feb',
                revenue: 45500,
                unitsSold: 227
            },
            {
                region: 'East',
                product: 'Lumen Lamp',
                category: 'Lighting',
                month: 'Jan',
                revenue: 18700,
                unitsSold: 340
            },
            {
                region: 'East',
                product: 'Lumen Lamp',
                category: 'Lighting',
                month: 'Feb',
                revenue: 19850,
                unitsSold: 361
            },
            {
                region: 'North',
                product: 'Vega Chair',
                category: 'Furniture',
                month: 'Jan',
                revenue: 31200,
                unitsSold: 156
            },
            {
                region: 'North',
                product: 'Vega Chair',
                category: 'Furniture',
                month: 'Feb',
                revenue: 29800,
                unitsSold: 149
            },
            {
                region: 'South',
                product: 'Nova Shelf',
                category: 'Storage',
                month: 'Jan',
                revenue: 22400,
                unitsSold: 187
            },
            {
                region: 'South',
                product: 'Nova Shelf',
                category: 'Storage',
                month: 'Feb',
                revenue: 24100,
                unitsSold: 201
            },
            {
                region: 'West',
                product: 'Orbit Monitor',
                category: 'Electronics',
                month: 'Jan',
                revenue: 51200,
                unitsSold: 128
            },
            {
                region: 'East',
                product: 'Orbit Monitor',
                category: 'Electronics',
                month: 'Feb',
                revenue: 53900,
                unitsSold: 135
            }
        ]
    }
];

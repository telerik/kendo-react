import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasets: DatasetDescriptor[] = [
    {
        id: 'monthly-sales',
        label: 'Monthly sales',
        description: 'Monthly revenue by region',
        fields: [
            { name: 'month', type: 'string', label: 'Month', description: 'Calendar month of the sales revenue' },
            {
                name: 'region',
                type: 'string',
                label: 'Region',
                description: 'Sales region where the revenue was earned'
            },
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
    },
    {
        id: 'support-tickets',
        label: 'Support tickets',
        description: 'Customer support tickets with their priority and resolution time',
        fields: [
            {
                name: 'priority',
                type: 'string',
                label: 'Priority',
                description: 'Priority of the ticket: Low, Medium, or High'
            },
            {
                name: 'category',
                type: 'string',
                label: 'Category',
                description: 'Support topic: Billing, Technical, or Account'
            },
            {
                name: 'resolutionHours',
                type: 'number',
                label: 'Resolution hours',
                description: 'Time taken to resolve the ticket, in hours'
            }
        ],
        data: [
            { priority: 'High', category: 'Billing', resolutionHours: 6 },
            { priority: 'Low', category: 'Technical', resolutionHours: 30 },
            { priority: 'Medium', category: 'Account', resolutionHours: 14 },
            { priority: 'High', category: 'Technical', resolutionHours: 9 },
            { priority: 'Low', category: 'Billing', resolutionHours: 22 }
        ]
    }
];

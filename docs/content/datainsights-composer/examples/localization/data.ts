import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasets: DatasetDescriptor[] = [
    {
        id: 'monthly-sales',
        label: 'Ventes mensuelles',
        description: 'Monthly revenue by region',
        fields: [
            { name: 'month', type: 'string', label: 'Mois', description: 'Calendar month of the sales revenue' },
            { name: 'region', type: 'string', label: 'Région', description: 'Sales region where the revenue was earned' },
            { name: 'revenue', type: 'number', label: 'Chiffre d’affaires', description: 'Revenue in EUR' }
        ],
        data: [
            { month: 'Janvier', region: 'Europe', revenue: 12000 },
            { month: 'Janvier', region: 'Amérique du Nord', revenue: 16500 },
            { month: 'Février', region: 'Europe', revenue: 14500 },
            { month: 'Février', region: 'Amérique du Nord', revenue: 15200 },
            { month: 'Mars', region: 'Europe', revenue: 13800 },
            { month: 'Mars', region: 'Amérique du Nord', revenue: 17900 }
        ]
    }
];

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
    },
    {
        id: 'sales_persons',
        label: 'Sales Representatives',
        description: 'Sales representatives with year-to-date sales and quota attainment.',
        fields: [
            { name: 'Name', type: 'string', label: 'Sales Representative', description: 'Full name of the sales representative' },
            { name: 'Territory', type: 'string', label: 'Territory', description: 'Sales territory assigned to the representative' },
            { name: 'TerritoryGroup', type: 'string', label: 'Territory Group', description: 'Geographic group containing the sales territory' },
            { name: 'Country', type: 'string', label: 'Country', description: 'Country assigned to the sales representative' },
            {
                name: 'SalesQuota',
                type: 'number',
                label: 'Annual Sales Quota (USD)',
                description: 'Annual sales quota in USD'
            },
            { name: 'Bonus', type: 'number', label: 'Bonus', description: 'Bonus amount in USD' },
            { name: 'CommissionPct', type: 'number', label: 'Commission %', description: 'Commission percentage' },
            { name: 'SalesYTD', type: 'number', label: 'Sales YTD', description: 'Year-to-date sales in USD' },
            { name: 'SalesLastYear', type: 'number', label: 'Sales Last Year', description: 'Prior year sales in USD' }
        ],
        data: [
            {
                Name: 'Linda Mitchell',
                Territory: 'Southwest',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 3000000,
                Bonus: 6700,
                CommissionPct: 0.012,
                SalesYTD: 4251368.55,
                SalesLastYear: 3763178.18
            },
            {
                Name: 'Jae Pak',
                Territory: 'Canada',
                TerritoryGroup: 'North America',
                Country: 'CA',
                SalesQuota: 3000000,
                Bonus: 6700,
                CommissionPct: 0.012,
                SalesYTD: 4116871.23,
                SalesLastYear: 3534944.74
            },
            {
                Name: 'Michael Blythe',
                Territory: 'Northeast',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 3000000,
                Bonus: 6700,
                CommissionPct: 0.012,
                SalesYTD: 3763178.18,
                SalesLastYear: 3189356.25
            },
            {
                Name: 'Ranjit Varkey Chudukatil',
                Territory: 'France',
                TerritoryGroup: 'Europe',
                Country: 'FR',
                SalesQuota: 2500000,
                Bonus: 5000,
                CommissionPct: 0.01,
                SalesYTD: 3121616.32,
                SalesLastYear: 2674930.47
            },
            {
                Name: 'José Saraiva',
                Territory: 'Canada',
                TerritoryGroup: 'North America',
                Country: 'CA',
                SalesQuota: 2500000,
                Bonus: 5000,
                CommissionPct: 0.01,
                SalesYTD: 2604540.72,
                SalesLastYear: 2038234.65
            },
            {
                Name: 'Shu Ito',
                Territory: 'Southeast',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 2500000,
                Bonus: 5000,
                CommissionPct: 0.01,
                SalesYTD: 2458535.62,
                SalesLastYear: 2194369.42
            },
            {
                Name: 'Tsvi Reiter',
                Territory: 'Central',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 2000000,
                Bonus: 3550,
                CommissionPct: 0.009,
                SalesYTD: 2315185.61,
                SalesLastYear: 1849907.28
            },
            {
                Name: 'Rachel Valdez',
                Territory: 'Germany',
                TerritoryGroup: 'Europe',
                Country: 'DE',
                SalesQuota: 2000000,
                Bonus: 3550,
                CommissionPct: 0.009,
                SalesYTD: 1827066.71,
                SalesLastYear: 1307949.79
            },
            {
                Name: 'Tete Mensa-Annan',
                Territory: 'Northwest',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 1500000,
                Bonus: 2000,
                CommissionPct: 0.008,
                SalesYTD: 1576562.2,
                SalesLastYear: 1307949.79
            },
            {
                Name: 'David Campbell',
                Territory: 'Northwest',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 1500000,
                Bonus: 2000,
                CommissionPct: 0.008,
                SalesYTD: 1421810.92,
                SalesLastYear: 1038098.24
            },
            {
                Name: 'Garrett Vargas',
                Territory: 'Canada',
                TerritoryGroup: 'North America',
                Country: 'CA',
                SalesQuota: 1500000,
                Bonus: 2000,
                CommissionPct: 0.008,
                SalesYTD: 1374027.41,
                SalesLastYear: 992631.59
            },
            {
                Name: 'Pamela Ansman-Wolfe',
                Territory: 'Northwest',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 1500000,
                Bonus: 2000,
                CommissionPct: 0.008,
                SalesYTD: 1352577.13,
                SalesLastYear: 1215137.16
            },
            {
                Name: 'Lynn Tsoflias',
                Territory: 'Australia',
                TerritoryGroup: 'Pacific',
                Country: 'AU',
                SalesQuota: 1500000,
                Bonus: 2000,
                CommissionPct: 0.008,
                SalesYTD: 1421810.92,
                SalesLastYear: 1155520.08
            },
            {
                Name: 'Amy Alberts',
                Territory: 'United Kingdom',
                TerritoryGroup: 'Europe',
                Country: 'GB',
                SalesQuota: 1500000,
                Bonus: 2000,
                CommissionPct: 0.007,
                SalesYTD: 519905.93,
                SalesLastYear: 377919.78
            },
            {
                Name: 'Nicky Zwyer',
                Territory: 'Australia',
                TerritoryGroup: 'Pacific',
                Country: 'AU',
                SalesQuota: 1000000,
                Bonus: 1500,
                CommissionPct: 0.007,
                SalesYTD: 998507.3,
                SalesLastYear: 785369.65
            },
            {
                Name: 'Stephen Jiang',
                Territory: 'Southeast',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 1000000,
                Bonus: 1500,
                CommissionPct: 0.007,
                SalesYTD: 872834.94,
                SalesLastYear: 723018.24
            },
            {
                Name: 'Syed Abbas',
                Territory: 'Central',
                TerritoryGroup: 'North America',
                Country: 'US',
                SalesQuota: 1000000,
                Bonus: 1500,
                CommissionPct: 0.007,
                SalesYTD: 687012.45,
                SalesLastYear: 512814.18
            }
        ]
    }
];

import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasets: DatasetDescriptor[] = [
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
    },
    {
        id: 'support_tickets',
        label: 'Support Tickets',
        description: 'Customer support tickets with category, priority, escalation, and resolution time.',
        fields: [
            { name: 'TicketId', type: 'string', label: 'Ticket ID', description: 'Unique identifier of the support ticket' },
            { name: 'Subject', type: 'string', label: 'Subject', description: 'Summary of the issue reported in the support ticket' },
            {
                name: 'Category',
                type: 'string',
                label: 'Category',
                description: 'Billing, Technical, Account, or Feature'
            },
            { name: 'Priority', type: 'string', label: 'Priority', description: 'Low, Medium, High, or Critical' },
            { name: 'Status', type: 'string', label: 'Status', description: 'Open, InProgress, Resolved, or Closed' },
            { name: 'IsEscalated', type: 'boolean', label: 'Escalated', description: 'Whether the support ticket was escalated for further assistance' },
            { name: 'CreatedDate', type: 'date', label: 'Created Date', description: 'Date when the support ticket was created' },
            { name: 'ResolvedDate', type: 'date', label: 'Resolved Date', description: 'Date when the support ticket was resolved' },
            { name: 'ResolutionHours', type: 'number', label: 'Resolution Hours', description: 'Hours to resolution' }
        ],
        data: [
            {
                TicketId: 'TCK-3001',
                Subject: 'Invoice shows duplicate charge',
                Category: 'Billing',
                Priority: 'High',
                Status: 'Resolved',
                IsEscalated: false,
                CreatedDate: '2025-01-03',
                ResolvedDate: '2025-01-05',
                ResolutionHours: 30
            },
            {
                TicketId: 'TCK-3002',
                Subject: 'API returns 500 on bulk import',
                Category: 'Technical',
                Priority: 'Critical',
                Status: 'Resolved',
                IsEscalated: true,
                CreatedDate: '2025-01-08',
                ResolvedDate: '2025-01-08',
                ResolutionHours: 6
            },
            {
                TicketId: 'TCK-3003',
                Subject: 'Cannot reset password',
                Category: 'Account',
                Priority: 'Medium',
                Status: 'Closed',
                IsEscalated: false,
                CreatedDate: '2025-01-15',
                ResolvedDate: '2025-01-16',
                ResolutionHours: 18
            },
            {
                TicketId: 'TCK-3004',
                Subject: 'Request: dark mode for dashboard',
                Category: 'Feature',
                Priority: 'Low',
                Status: 'Open',
                IsEscalated: false,
                CreatedDate: '2025-01-22',
                ResolvedDate: null,
                ResolutionHours: 0
            },
            {
                TicketId: 'TCK-3005',
                Subject: 'Export to CSV times out on large datasets',
                Category: 'Technical',
                Priority: 'High',
                Status: 'InProgress',
                IsEscalated: true,
                CreatedDate: '2025-01-27',
                ResolvedDate: null,
                ResolutionHours: 0
            },
            {
                TicketId: 'TCK-3006',
                Subject: 'Refund not reflected in account balance',
                Category: 'Billing',
                Priority: 'Medium',
                Status: 'Resolved',
                IsEscalated: false,
                CreatedDate: '2025-02-02',
                ResolvedDate: '2025-02-04',
                ResolutionHours: 40
            },
            {
                TicketId: 'TCK-3007',
                Subject: 'Two-factor auth codes not arriving',
                Category: 'Account',
                Priority: 'Critical',
                Status: 'Resolved',
                IsEscalated: true,
                CreatedDate: '2025-02-09',
                ResolvedDate: '2025-02-09',
                ResolutionHours: 3
            },
            {
                TicketId: 'TCK-3008',
                Subject: 'Request: keyboard shortcuts',
                Category: 'Feature',
                Priority: 'Low',
                Status: 'Closed',
                IsEscalated: false,
                CreatedDate: '2025-02-14',
                ResolvedDate: '2025-02-20',
                ResolutionHours: 140
            },
            {
                TicketId: 'TCK-3009',
                Subject: 'Dashboard chart fails to render on Safari',
                Category: 'Technical',
                Priority: 'Medium',
                Status: 'InProgress',
                IsEscalated: false,
                CreatedDate: '2025-02-19',
                ResolvedDate: null,
                ResolutionHours: 0
            },
            {
                TicketId: 'TCK-3010',
                Subject: 'Billing address change request',
                Category: 'Billing',
                Priority: 'Low',
                Status: 'Resolved',
                IsEscalated: false,
                CreatedDate: '2025-02-25',
                ResolvedDate: '2025-02-27',
                ResolutionHours: 46
            },
            {
                TicketId: 'TCK-3011',
                Subject: 'Account merge produces duplicate records',
                Category: 'Account',
                Priority: 'Critical',
                Status: 'Open',
                IsEscalated: true,
                CreatedDate: '2025-03-03',
                ResolvedDate: null,
                ResolutionHours: 0
            },
            {
                TicketId: 'TCK-3012',
                Subject: 'Request: SSO with Okta',
                Category: 'Feature',
                Priority: 'Medium',
                Status: 'Open',
                IsEscalated: false,
                CreatedDate: '2025-03-10',
                ResolvedDate: null,
                ResolutionHours: 0
            }
        ]
    },
    {
        id: 'website_traffic',
        label: 'Website Traffic',
        description: 'Weekly website sessions and conversions broken down by channel and device.',
        fields: [
            { name: 'Date', type: 'date', label: 'Date', description: 'Date of the website traffic measurements' },
            {
                name: 'Channel',
                type: 'string',
                label: 'Channel',
                description: 'Organic, Paid, Social, Email, or Direct'
            },
            { name: 'Device', type: 'string', label: 'Device', description: 'Desktop, Mobile, or Tablet' },
            { name: 'Sessions', type: 'number', label: 'Sessions', description: 'Number of visits to the website' },
            { name: 'Conversions', type: 'number', label: 'Conversions', description: 'Number of completed conversion actions on the website' },
            {
                name: 'Bounced',
                type: 'boolean',
                label: 'High Bounce Day',
                description: 'Bounce rate exceeded 60% that day'
            },
            { name: 'RevenueUSD', type: 'number', label: 'Revenue', description: 'Attributed revenue in USD' }
        ],
        data: [
            {
                Date: '2025-01-06',
                Channel: 'Organic',
                Device: 'Desktop',
                Sessions: 4210,
                Conversions: 168,
                Bounced: false,
                RevenueUSD: 12400
            },
            {
                Date: '2025-01-06',
                Channel: 'Paid',
                Device: 'Mobile',
                Sessions: 2870,
                Conversions: 143,
                Bounced: false,
                RevenueUSD: 9800
            },
            {
                Date: '2025-01-13',
                Channel: 'Social',
                Device: 'Mobile',
                Sessions: 1980,
                Conversions: 39,
                Bounced: true,
                RevenueUSD: 2100
            },
            {
                Date: '2025-01-13',
                Channel: 'Email',
                Device: 'Desktop',
                Sessions: 1340,
                Conversions: 87,
                Bounced: false,
                RevenueUSD: 6300
            },
            {
                Date: '2025-01-20',
                Channel: 'Direct',
                Device: 'Desktop',
                Sessions: 3020,
                Conversions: 151,
                Bounced: false,
                RevenueUSD: 11200
            },
            {
                Date: '2025-01-20',
                Channel: 'Organic',
                Device: 'Mobile',
                Sessions: 3890,
                Conversions: 117,
                Bounced: false,
                RevenueUSD: 8600
            },
            {
                Date: '2025-01-27',
                Channel: 'Paid',
                Device: 'Desktop',
                Sessions: 2650,
                Conversions: 159,
                Bounced: false,
                RevenueUSD: 13100
            },
            {
                Date: '2025-01-27',
                Channel: 'Social',
                Device: 'Tablet',
                Sessions: 780,
                Conversions: 12,
                Bounced: true,
                RevenueUSD: 640
            },
            {
                Date: '2025-02-03',
                Channel: 'Organic',
                Device: 'Desktop',
                Sessions: 4460,
                Conversions: 178,
                Bounced: false,
                RevenueUSD: 13800
            },
            {
                Date: '2025-02-03',
                Channel: 'Email',
                Device: 'Mobile',
                Sessions: 1510,
                Conversions: 98,
                Bounced: false,
                RevenueUSD: 7100
            },
            {
                Date: '2025-02-10',
                Channel: 'Direct',
                Device: 'Mobile',
                Sessions: 2210,
                Conversions: 88,
                Bounced: false,
                RevenueUSD: 6700
            },
            {
                Date: '2025-02-10',
                Channel: 'Paid',
                Device: 'Tablet',
                Sessions: 640,
                Conversions: 19,
                Bounced: true,
                RevenueUSD: 1500
            },
            {
                Date: '2025-02-17',
                Channel: 'Social',
                Device: 'Desktop',
                Sessions: 2040,
                Conversions: 61,
                Bounced: false,
                RevenueUSD: 3900
            },
            {
                Date: '2025-02-17',
                Channel: 'Organic',
                Device: 'Tablet',
                Sessions: 910,
                Conversions: 36,
                Bounced: false,
                RevenueUSD: 2800
            },
            {
                Date: '2025-02-24',
                Channel: 'Direct',
                Device: 'Desktop',
                Sessions: 3340,
                Conversions: 167,
                Bounced: false,
                RevenueUSD: 12900
            }
        ]
    },
    {
        id: 'inventory_stock',
        label: 'Inventory Stock',
        description: 'Warehouse inventory levels with reorder thresholds and unit cost.',
        fields: [
            { name: 'SKU', type: 'string', label: 'SKU', description: 'Stock keeping unit identifying the inventory item' },
            { name: 'ProductName', type: 'string', label: 'Product Name', description: 'Name of the product held in inventory' },
            { name: 'Warehouse', type: 'string', label: 'Warehouse', description: 'East, West, Central, or North' },
            { name: 'Category', type: 'string', label: 'Category', description: 'Product category used to group inventory items' },
            { name: 'UnitsInStock', type: 'number', label: 'Units In Stock', description: 'Number of product units currently in stock' },
            {
                name: 'ReorderPoint',
                type: 'number',
                label: 'Reorder Point',
                description: 'Stock threshold that triggers reorder'
            },
            {
                name: 'NeedsReorder',
                type: 'boolean',
                label: 'Needs Reorder',
                description: 'UnitsInStock at or below ReorderPoint'
            },
            { name: 'UnitCost', type: 'number', label: 'Unit Cost', description: 'Cost per unit in USD' }
        ],
        data: [
            {
                SKU: 'FRN-1001',
                ProductName: 'Aria Desk',
                Warehouse: 'West',
                Category: 'Furniture',
                UnitsInStock: 84,
                ReorderPoint: 50,
                NeedsReorder: false,
                UnitCost: 145
            },
            {
                SKU: 'FRN-1002',
                ProductName: 'Vega Chair',
                Warehouse: 'North',
                Category: 'Furniture',
                UnitsInStock: 32,
                ReorderPoint: 40,
                NeedsReorder: true,
                UnitCost: 89
            },
            {
                SKU: 'LGT-2001',
                ProductName: 'Lumen Lamp',
                Warehouse: 'East',
                Category: 'Lighting',
                UnitsInStock: 210,
                ReorderPoint: 100,
                NeedsReorder: false,
                UnitCost: 22
            },
            {
                SKU: 'LGT-2002',
                ProductName: 'Solstice Floor Lamp',
                Warehouse: 'East',
                Category: 'Lighting',
                UnitsInStock: 58,
                ReorderPoint: 60,
                NeedsReorder: true,
                UnitCost: 47
            },
            {
                SKU: 'STG-3001',
                ProductName: 'Nova Shelf',
                Warehouse: 'South',
                Category: 'Storage',
                UnitsInStock: 145,
                ReorderPoint: 75,
                NeedsReorder: false,
                UnitCost: 63
            },
            {
                SKU: 'STG-3002',
                ProductName: 'Orbit Cabinet',
                Warehouse: 'Central',
                Category: 'Storage',
                UnitsInStock: 19,
                ReorderPoint: 30,
                NeedsReorder: true,
                UnitCost: 132
            },
            {
                SKU: 'ELC-4001',
                ProductName: 'Orbit Monitor',
                Warehouse: 'West',
                Category: 'Electronics',
                UnitsInStock: 96,
                ReorderPoint: 40,
                NeedsReorder: false,
                UnitCost: 210
            },
            {
                SKU: 'ELC-4002',
                ProductName: 'Pulse Keyboard',
                Warehouse: 'Central',
                Category: 'Electronics',
                UnitsInStock: 24,
                ReorderPoint: 50,
                NeedsReorder: true,
                UnitCost: 38
            },
            {
                SKU: 'ELC-4003',
                ProductName: 'Halo Webcam',
                Warehouse: 'East',
                Category: 'Electronics',
                UnitsInStock: 71,
                ReorderPoint: 35,
                NeedsReorder: false,
                UnitCost: 54
            },
            {
                SKU: 'FRN-1003',
                ProductName: 'Drift Bookshelf',
                Warehouse: 'North',
                Category: 'Furniture',
                UnitsInStock: 12,
                ReorderPoint: 25,
                NeedsReorder: true,
                UnitCost: 118
            },
            {
                SKU: 'LGT-2003',
                ProductName: 'Ember Desk Lamp',
                Warehouse: 'South',
                Category: 'Lighting',
                UnitsInStock: 133,
                ReorderPoint: 60,
                NeedsReorder: false,
                UnitCost: 31
            },
            {
                SKU: 'STG-3003',
                ProductName: 'Cascade Drawer Unit',
                Warehouse: 'West',
                Category: 'Storage',
                UnitsInStock: 27,
                ReorderPoint: 35,
                NeedsReorder: true,
                UnitCost: 97
            }
        ]
    },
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

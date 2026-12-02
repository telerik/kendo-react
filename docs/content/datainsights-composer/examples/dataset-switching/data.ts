import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasetDescriptors: DatasetDescriptor[] = [
    {
        id: 'sales_orders',
        label: 'Sales Orders',
        description: 'Individual sales orders with order/ship dates and total amount due.',
        fields: [
            { name: 'SalesOrderID', type: 'number', label: 'Sales Order ID', description: 'Unique identifier of the sales order' },
            { name: 'OrderDate', type: 'date', label: 'Order Date', description: 'Date when the customer placed the order' },
            { name: 'ShipDate', type: 'date', label: 'Ship Date', description: 'Date when the order was shipped' },
            { name: 'SubTotal', type: 'number', label: 'Subtotal (USD)', description: 'Subtotal in USD' },
            { name: 'TaxAmt', type: 'number', label: 'Tax (USD)', description: 'Tax in USD' },
            { name: 'Freight', type: 'number', label: 'Freight (USD)', description: 'Freight charge in USD' },
            { name: 'TotalDue', type: 'number', label: 'Order Total (USD)', description: 'Order total in USD' },
            { name: 'OrderChannel', type: 'string', label: 'Order Channel', description: 'Online or Offline' },
            { name: 'Territory', type: 'string', label: 'Territory', description: 'Sales territory associated with the order' },
            { name: 'TerritoryGroup', type: 'string', label: 'Territory Group', description: 'Geographic group containing the sales territory' },
            { name: 'SalesPerson', type: 'string', label: 'Sales Representative', description: 'Sales representative responsible for the order' }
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
        ]
    }
];

export const datasetRows: Record<string, object[]> = {
    sales_orders: [
        {
            SalesOrderID: 75123,
            OrderDate: '2025-04-28',
            ShipDate: '2025-05-05',
            SubTotal: 18234.56,
            TaxAmt: 1458.76,
            Freight: 455.86,
            TotalDue: 20149.18,
            OrderChannel: 'Online',
            Territory: 'Southwest',
            TerritoryGroup: 'North America',
            SalesPerson: 'Linda Mitchell'
        },
        {
            SalesOrderID: 75122,
            OrderDate: '2025-04-27',
            ShipDate: '2025-05-04',
            SubTotal: 42100,
            TaxAmt: 3368,
            Freight: 1052.5,
            TotalDue: 46520.5,
            OrderChannel: 'Offline',
            Territory: 'Canada',
            TerritoryGroup: 'North America',
            SalesPerson: 'Jae Pak'
        },
        {
            SalesOrderID: 75121,
            OrderDate: '2025-04-26',
            ShipDate: '2025-05-03',
            SubTotal: 9875.4,
            TaxAmt: 790.03,
            Freight: 246.89,
            TotalDue: 10912.32,
            OrderChannel: 'Online',
            Territory: 'Northeast',
            TerritoryGroup: 'North America',
            SalesPerson: 'Michael Blythe'
        },
        {
            SalesOrderID: 75120,
            OrderDate: '2025-04-25',
            ShipDate: '2025-05-02',
            SubTotal: 67450.8,
            TaxAmt: 5396.06,
            Freight: 1686.27,
            TotalDue: 74533.13,
            OrderChannel: 'Offline',
            Territory: 'France',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Ranjit Varkey Chudukatil'
        },
        {
            SalesOrderID: 75119,
            OrderDate: '2025-04-24',
            ShipDate: '2025-05-01',
            SubTotal: 3200,
            TaxAmt: 256,
            Freight: 80,
            TotalDue: 3536,
            OrderChannel: 'Online',
            Territory: 'Australia',
            TerritoryGroup: 'Pacific',
            SalesPerson: 'Lynn Tsoflias'
        },
        {
            SalesOrderID: 75118,
            OrderDate: '2025-04-23',
            ShipDate: '2025-04-30',
            SubTotal: 22860,
            TaxAmt: 1828.8,
            Freight: 571.5,
            TotalDue: 25260.3,
            OrderChannel: 'Offline',
            Territory: 'Central',
            TerritoryGroup: 'North America',
            SalesPerson: 'Tsvi Reiter'
        },
        {
            SalesOrderID: 75117,
            OrderDate: '2025-04-22',
            ShipDate: '2025-04-29',
            SubTotal: 5640.75,
            TaxAmt: 451.26,
            Freight: 141.02,
            TotalDue: 6233.03,
            OrderChannel: 'Online',
            Territory: 'Germany',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Rachel Valdez'
        },
        {
            SalesOrderID: 75116,
            OrderDate: '2025-04-21',
            ShipDate: '2025-04-28',
            SubTotal: 31780.2,
            TaxAmt: 2542.42,
            Freight: 794.51,
            TotalDue: 35117.13,
            OrderChannel: 'Offline',
            Territory: 'Northwest',
            TerritoryGroup: 'North America',
            SalesPerson: 'Tete Mensa-Annan'
        },
        {
            SalesOrderID: 75115,
            OrderDate: '2025-04-20',
            ShipDate: '2025-04-27',
            SubTotal: 14990,
            TaxAmt: 1199.2,
            Freight: 374.75,
            TotalDue: 16563.95,
            OrderChannel: 'Online',
            Territory: 'Canada',
            TerritoryGroup: 'North America',
            SalesPerson: 'José Saraiva'
        },
        {
            SalesOrderID: 75114,
            OrderDate: '2025-04-19',
            ShipDate: '2025-04-26',
            SubTotal: 8900,
            TaxAmt: 712,
            Freight: 222.5,
            TotalDue: 9834.5,
            OrderChannel: 'Online',
            Territory: 'Southeast',
            TerritoryGroup: 'North America',
            SalesPerson: 'Shu Ito'
        },
        {
            SalesOrderID: 75113,
            OrderDate: '2025-04-18',
            ShipDate: '2025-04-25',
            SubTotal: 55200,
            TaxAmt: 4416,
            Freight: 1380,
            TotalDue: 60996,
            OrderChannel: 'Offline',
            Territory: 'United Kingdom',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Amy Alberts'
        },
        {
            SalesOrderID: 75112,
            OrderDate: '2025-04-17',
            ShipDate: '2025-04-24',
            SubTotal: 7345.6,
            TaxAmt: 587.65,
            Freight: 183.64,
            TotalDue: 8116.89,
            OrderChannel: 'Online',
            Territory: 'Southwest',
            TerritoryGroup: 'North America',
            SalesPerson: 'Linda Mitchell'
        },
        {
            SalesOrderID: 75111,
            OrderDate: '2025-04-16',
            ShipDate: '2025-04-23',
            SubTotal: 19845,
            TaxAmt: 1587.6,
            Freight: 496.13,
            TotalDue: 21928.73,
            OrderChannel: 'Offline',
            Territory: 'Northwest',
            TerritoryGroup: 'North America',
            SalesPerson: 'David Campbell'
        },
        {
            SalesOrderID: 75110,
            OrderDate: '2025-04-15',
            ShipDate: '2025-04-22',
            SubTotal: 4210.3,
            TaxAmt: 336.82,
            Freight: 105.26,
            TotalDue: 4652.38,
            OrderChannel: 'Online',
            Territory: 'Australia',
            TerritoryGroup: 'Pacific',
            SalesPerson: 'Nicky Zwyer'
        },
        {
            SalesOrderID: 75109,
            OrderDate: '2025-04-14',
            ShipDate: '2025-04-21',
            SubTotal: 28670,
            TaxAmt: 2293.6,
            Freight: 716.75,
            TotalDue: 31680.35,
            OrderChannel: 'Offline',
            Territory: 'France',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Ranjit Varkey Chudukatil'
        },
        {
            SalesOrderID: 75108,
            OrderDate: '2025-04-13',
            ShipDate: '2025-04-20',
            SubTotal: 12500,
            TaxAmt: 1000,
            Freight: 312.5,
            TotalDue: 13812.5,
            OrderChannel: 'Online',
            Territory: 'Central',
            TerritoryGroup: 'North America',
            SalesPerson: 'Syed Abbas'
        },
        {
            SalesOrderID: 75107,
            OrderDate: '2025-04-12',
            ShipDate: '2025-04-19',
            SubTotal: 6780.45,
            TaxAmt: 542.44,
            Freight: 169.51,
            TotalDue: 7492.4,
            OrderChannel: 'Online',
            Territory: 'Northeast',
            TerritoryGroup: 'North America',
            SalesPerson: 'Michael Blythe'
        },
        {
            SalesOrderID: 75106,
            OrderDate: '2025-04-11',
            ShipDate: '2025-04-18',
            SubTotal: 39500,
            TaxAmt: 3160,
            Freight: 987.5,
            TotalDue: 43647.5,
            OrderChannel: 'Offline',
            Territory: 'Canada',
            TerritoryGroup: 'North America',
            SalesPerson: 'Garrett Vargas'
        },
        {
            SalesOrderID: 75105,
            OrderDate: '2025-04-10',
            ShipDate: '2025-04-17',
            SubTotal: 2140,
            TaxAmt: 171.2,
            Freight: 53.5,
            TotalDue: 2364.7,
            OrderChannel: 'Online',
            Territory: 'Germany',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Rachel Valdez'
        },
        {
            SalesOrderID: 75104,
            OrderDate: '2025-04-09',
            ShipDate: '2025-04-16',
            SubTotal: 16780,
            TaxAmt: 1342.4,
            Freight: 419.5,
            TotalDue: 18541.9,
            OrderChannel: 'Offline',
            Territory: 'Southeast',
            TerritoryGroup: 'North America',
            SalesPerson: 'Stephen Jiang'
        },
        {
            SalesOrderID: 75103,
            OrderDate: '2025-03-30',
            ShipDate: '2025-04-06',
            SubTotal: 48320,
            TaxAmt: 3865.6,
            Freight: 1208,
            TotalDue: 53393.6,
            OrderChannel: 'Offline',
            Territory: 'Southwest',
            TerritoryGroup: 'North America',
            SalesPerson: 'Linda Mitchell'
        },
        {
            SalesOrderID: 75102,
            OrderDate: '2025-03-28',
            ShipDate: '2025-04-04',
            SubTotal: 9100,
            TaxAmt: 728,
            Freight: 227.5,
            TotalDue: 10055.5,
            OrderChannel: 'Online',
            Territory: 'Australia',
            TerritoryGroup: 'Pacific',
            SalesPerson: 'Lynn Tsoflias'
        },
        {
            SalesOrderID: 75101,
            OrderDate: '2025-03-25',
            ShipDate: '2025-04-01',
            SubTotal: 33400,
            TaxAmt: 2672,
            Freight: 835,
            TotalDue: 36907,
            OrderChannel: 'Offline',
            Territory: 'Canada',
            TerritoryGroup: 'North America',
            SalesPerson: 'Jae Pak'
        },
        {
            SalesOrderID: 75100,
            OrderDate: '2025-03-22',
            ShipDate: '2025-03-29',
            SubTotal: 5670.8,
            TaxAmt: 453.66,
            Freight: 141.77,
            TotalDue: 6266.23,
            OrderChannel: 'Online',
            Territory: 'United Kingdom',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Amy Alberts'
        },
        {
            SalesOrderID: 75099,
            OrderDate: '2025-03-20',
            ShipDate: '2025-03-27',
            SubTotal: 24600,
            TaxAmt: 1968,
            Freight: 615,
            TotalDue: 27183,
            OrderChannel: 'Offline',
            Territory: 'Northwest',
            TerritoryGroup: 'North America',
            SalesPerson: 'Pamela Ansman-Wolfe'
        },
        {
            SalesOrderID: 75098,
            OrderDate: '2025-03-18',
            ShipDate: '2025-03-25',
            SubTotal: 11230.5,
            TaxAmt: 898.44,
            Freight: 280.76,
            TotalDue: 12409.7,
            OrderChannel: 'Online',
            Territory: 'France',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Ranjit Varkey Chudukatil'
        },
        {
            SalesOrderID: 75097,
            OrderDate: '2025-03-15',
            ShipDate: '2025-03-22',
            SubTotal: 7845,
            TaxAmt: 627.6,
            Freight: 196.13,
            TotalDue: 8668.73,
            OrderChannel: 'Online',
            Territory: 'Central',
            TerritoryGroup: 'North America',
            SalesPerson: 'Tsvi Reiter'
        },
        {
            SalesOrderID: 75096,
            OrderDate: '2025-03-12',
            ShipDate: '2025-03-19',
            SubTotal: 62400,
            TaxAmt: 4992,
            Freight: 1560,
            TotalDue: 68952,
            OrderChannel: 'Offline',
            Territory: 'Germany',
            TerritoryGroup: 'Europe',
            SalesPerson: 'Rachel Valdez'
        },
        {
            SalesOrderID: 75095,
            OrderDate: '2025-03-10',
            ShipDate: '2025-03-17',
            SubTotal: 3890,
            TaxAmt: 311.2,
            Freight: 97.25,
            TotalDue: 4298.45,
            OrderChannel: 'Online',
            Territory: 'Southeast',
            TerritoryGroup: 'North America',
            SalesPerson: 'Shu Ito'
        },
        {
            SalesOrderID: 75094,
            OrderDate: '2025-03-08',
            ShipDate: '2025-03-15',
            SubTotal: 17650,
            TaxAmt: 1412,
            Freight: 441.25,
            TotalDue: 19503.25,
            OrderChannel: 'Offline',
            Territory: 'Canada',
            TerritoryGroup: 'North America',
            SalesPerson: 'José Saraiva'
        }
    ],
    sales_persons: [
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
    ],
    support_tickets: [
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
    ],
    website_traffic: [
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
};

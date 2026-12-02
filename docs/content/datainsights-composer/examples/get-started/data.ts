import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasets: DatasetDescriptor[] = [
    {
        id: 'sales-orders',
        label: 'Sales orders',
        description: 'Customer orders with the region, product category, quantity, and revenue of each order.',
        fields: [
            { name: 'OrderDate', type: 'date', label: 'Order date', description: 'Date when the customer placed the order' },
            { name: 'Region', type: 'string', description: 'Sales region of the customer' },
            { name: 'Category', type: 'string', description: 'Product category' },
            { name: 'Product', type: 'string', description: 'Name of the product sold' },
            { name: 'Quantity', type: 'number', description: 'Units sold' },
            { name: 'Revenue', type: 'number', description: 'Revenue in USD' }
        ],
        data: [
            {
                OrderDate: '2026-01-08',
                Region: 'North America',
                Category: 'Beverages',
                Product: 'Chai',
                Quantity: 40,
                Revenue: 720
            },
            {
                OrderDate: '2026-01-15',
                Region: 'Europe',
                Category: 'Condiments',
                Product: 'Aniseed Syrup',
                Quantity: 25,
                Revenue: 250
            },
            {
                OrderDate: '2026-01-22',
                Region: 'Asia',
                Category: 'Seafood',
                Product: 'Ikura',
                Quantity: 18,
                Revenue: 558
            },
            {
                OrderDate: '2026-02-03',
                Region: 'North America',
                Category: 'Dairy',
                Product: 'Gorgonzola',
                Quantity: 30,
                Revenue: 375
            },
            {
                OrderDate: '2026-02-11',
                Region: 'Europe',
                Category: 'Beverages',
                Product: 'Chang',
                Quantity: 55,
                Revenue: 1045
            },
            {
                OrderDate: '2026-02-19',
                Region: 'Asia',
                Category: 'Condiments',
                Product: 'Soy Sauce',
                Quantity: 60,
                Revenue: 540
            },
            {
                OrderDate: '2026-03-02',
                Region: 'North America',
                Category: 'Seafood',
                Product: 'Carnarvon Tigers',
                Quantity: 12,
                Revenue: 750
            },
            {
                OrderDate: '2026-03-09',
                Region: 'Europe',
                Category: 'Dairy',
                Product: 'Camembert',
                Quantity: 35,
                Revenue: 1190
            },
            {
                OrderDate: '2026-03-17',
                Region: 'Asia',
                Category: 'Beverages',
                Product: 'Green Tea',
                Quantity: 70,
                Revenue: 630
            },
            {
                OrderDate: '2026-04-05',
                Region: 'North America',
                Category: 'Condiments',
                Product: 'Hot Sauce',
                Quantity: 45,
                Revenue: 585
            },
            {
                OrderDate: '2026-04-14',
                Region: 'Europe',
                Category: 'Seafood',
                Product: 'Smoked Salmon',
                Quantity: 20,
                Revenue: 680
            },
            {
                OrderDate: '2026-04-23',
                Region: 'Asia',
                Category: 'Dairy',
                Product: 'Paneer',
                Quantity: 50,
                Revenue: 475
            },
            {
                OrderDate: '2026-05-06',
                Region: 'North America',
                Category: 'Beverages',
                Product: 'Cold Brew',
                Quantity: 80,
                Revenue: 1120
            },
            {
                OrderDate: '2026-05-13',
                Region: 'Europe',
                Category: 'Condiments',
                Product: 'Dijon Mustard',
                Quantity: 33,
                Revenue: 412
            },
            {
                OrderDate: '2026-05-27',
                Region: 'Asia',
                Category: 'Seafood',
                Product: 'Dried Squid',
                Quantity: 28,
                Revenue: 392
            },
            {
                OrderDate: '2026-06-04',
                Region: 'North America',
                Category: 'Dairy',
                Product: 'Cheddar',
                Quantity: 42,
                Revenue: 546
            },
            {
                OrderDate: '2026-06-12',
                Region: 'Europe',
                Category: 'Beverages',
                Product: 'Sparkling Water',
                Quantity: 90,
                Revenue: 810
            },
            {
                OrderDate: '2026-06-25',
                Region: 'Asia',
                Category: 'Condiments',
                Product: 'Miso Paste',
                Quantity: 38,
                Revenue: 456
            }
        ]
    }
];

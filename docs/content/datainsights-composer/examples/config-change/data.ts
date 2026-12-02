import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export const datasets: DatasetDescriptor[] = [
    {
        id: 'orders',
        label: 'Orders',
        description: 'Customer orders with the region, product category, quantity, and revenue of each order.',
        fields: [
            { name: 'OrderId', type: 'number', label: 'Order ID', description: 'Unique identifier of the customer order' },
            { name: 'Region', type: 'string', description: 'Sales region of the customer' },
            { name: 'Category', type: 'string', description: 'Product category of the sold item' },
            { name: 'Quantity', type: 'number', description: 'Number of product units in the order' },
            { name: 'Revenue', type: 'number', description: 'Revenue in USD' }
        ],
        data: Array.from({ length: 120 }, (_, index) => ({
            OrderId: 1000 + index,
            Region: ['Europe', 'Asia', 'North America'][index % 3],
            Category: ['Beverages', 'Condiments', 'Seafood', 'Dairy'][index % 4],
            Quantity: 5 + ((index * 7) % 40),
            Revenue: 100 + ((index * 137) % 1900)
        }))
    }
];

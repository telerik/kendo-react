import type { DatasetDescriptor } from '@progress/kendo-react-datainsights-composer';

export interface Order {
    OrderID: number;
    OrderDate: string;
    ShipCountry: string;
    ShipCity: string;
    Freight: number;
}

interface OrdersResponse {
    value: Order[];
}

export const ordersDataset: DatasetDescriptor = {
    id: 'remote-orders',
    label: 'Northwind orders',
    description: 'Orders loaded from the Northwind OData service, including shipping location and freight cost.',
    fields: [
        { name: 'OrderID', type: 'number', label: 'Order ID', description: 'Unique identifier of the customer order' },
        { name: 'OrderDate', type: 'date', label: 'Order date', description: 'Date when the customer placed the order' },
        { name: 'ShipCountry', type: 'string', label: 'Ship country', description: 'Country where the order is shipped' },
        { name: 'ShipCity', type: 'string', label: 'Ship city', description: 'City where the order is shipped' },
        { name: 'Freight', type: 'number', label: 'Freight', description: 'Shipping cost in USD' }
    ]
};

export const fetchOrders = async (signal?: AbortSignal): Promise<Order[]> => {
    const query = new URLSearchParams({
        $select: 'OrderID,OrderDate,ShipCountry,ShipCity,Freight',
        $top: '100'
    });
    const response = await fetch(`https://demos.telerik.com/service/v2/odata/Orders?${query}`, { signal });

    if (!response.ok) {
        throw new Error(`Loading orders failed with status ${response.status}`);
    }

    const result = (await response.json()) as OrdersResponse;

    return result.value;
};

import * as React from 'react';
import { Menu, MenuItemModel } from '@progress/kendo-react-layout';

const items: MenuItemModel[] = [
    {
        text: 'Sales',
        items: [
            { text: 'Revenue reports', groupHeader: true },
            { text: 'Daily revenue' },
            { text: 'Monthly revenue' },
            { text: 'Customer reports', groupHeader: true },
            { text: 'Active customers' },
            { text: 'Outstanding balances' }
        ]
    },
    {
        text: 'Inventory',
        items: [
            { text: 'Stock reports', groupHeader: true },
            { text: 'In stock' },
            { text: 'Low stock' },
            { text: 'Planning reports', groupHeader: true },
            { text: 'Reserved stock' },
            { text: 'Incoming stock' }
        ]
    },
    {
        text: 'Fulfillment',
        items: [
            { text: 'Shipment reports', groupHeader: true },
            { text: 'Pending shipments' },
            { text: 'Completed deliveries' },
            { text: 'Performance reports', groupHeader: true },
            { text: 'On-time dispatch' },
            { text: 'Delayed shipments' }
        ]
    }
];

const App = () => (
    <nav aria-label="Commerce reports">
        <Menu items={items} />
    </nav>
);

export default App;

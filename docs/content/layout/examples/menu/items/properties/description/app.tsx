import * as React from 'react';
import './styles.css';

import { Menu, MenuItemModel } from '@progress/kendo-react-layout';

const items: MenuItemModel[] = [
    {
        text: 'Order',
        items: [
            {
                text: 'Details',
                cssClass: 'description-menu-item',
                description: 'Review the customer and order',
                items: [
                    {
                        text: 'Customer account',
                        cssClass: 'description-menu-item',
                        description: 'Northwind Traders / Account #2018'
                    },
                    {
                        text: 'Line items',
                        cssClass: 'description-menu-item',
                        description: '12 wireless scanners / $2,480'
                    }
                ]
            },
            {
                text: 'Activity',
                cssClass: 'description-menu-item',
                description: 'Track the order lifecycle',
                items: [
                    {
                        text: 'Payment received',
                        cssClass: 'description-menu-item',
                        description: 'Paid in full on October 21'
                    },
                    {
                        text: 'Stock reserved',
                        cssClass: 'description-menu-item',
                        description: '12 units at the central warehouse'
                    }
                ]
            }
        ]
    }
];

const App = () => (
    <nav aria-label="Order workspace">
        <Menu items={items} />
    </nav>
);

export default App;

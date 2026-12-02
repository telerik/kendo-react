import * as React from 'react';
import { Menu, MenuItem, MenuItemActionsRenderProps } from '@progress/kendo-react-layout';
import './styles.css';

const queues: Record<string, number> = {
    review: 2,
    address: 1,
    completed: 1,
    cancelled: 0,
    picking: 2,
    shipping: 3,
    inspection: 1,
    refund: 1
};

const count = (names: string[]) => names.reduce((total, name) => total + queues[name], 0);

const QueueCount = ({ item }: MenuItemActionsRenderProps) => <span className="queue-count">{item.data}</span>;

const App = () => (
    <nav aria-label="Order queues">
        <Menu>
            <MenuItem
                text="Orders"
                data={count(['review', 'address', 'completed', 'cancelled'])}
                actionsRender={QueueCount}
            >
                <MenuItem text="Review required" />
                <MenuItem text="Address checks" />
                <MenuItem text="Completed" />
                <MenuItem text="Cancelled" />
            </MenuItem>
            <MenuItem
                text="Fulfillment"
                data={count(['picking', 'shipping', 'inspection', 'refund'])}
                actionsRender={QueueCount}
            >
                <MenuItem text="Picking" />
                <MenuItem text="Ready to ship" />
                <MenuItem text="Awaiting inspection" />
                <MenuItem text="Refund pending" />
            </MenuItem>
            <MenuItem text="Actions" />
        </Menu>
    </nav>
);

export default App;

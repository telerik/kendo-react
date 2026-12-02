import * as React from 'react';
import { Menu, MenuItem, MenuItemGroupHeaderRenderProps } from '@progress/kendo-react-layout';
import { SvgIcon } from '@progress/kendo-react-common';
import { folderIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const ReportGroup = ({ item }: MenuItemGroupHeaderRenderProps) => (
    <div className="report-group">
        <SvgIcon icon={folderIcon} aria-hidden={true} />
        <strong>{item.text}</strong>
    </div>
);

const App = () => (
    <nav aria-label="Department reports">
        <Menu>
            <MenuItem text="Operations">
                <MenuItem text="Warehouse reports" groupHeader={true} groupHeaderRender={ReportGroup} />
                <MenuItem text="Warehouse capacity" />
                <MenuItem text="Dispatch performance" />
                <MenuItem text="Delivery Reports" groupHeader={true} groupHeaderRender={ReportGroup} />
                <MenuItem text="On-time deliveries" />
                <MenuItem text="Delayed deliveries" />
                <MenuItem text="Shipping costs" />
            </MenuItem>
        </Menu>
    </nav>
);

export default App;

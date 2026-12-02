import * as React from 'react';

import { Menu, MenuItem } from '@progress/kendo-react-layout';

import './styles.css';

const successStyle: React.CSSProperties = {
    backgroundColor: 'var(--kendo-color-success-subtle)',
    color: 'var(--kendo-color-success-on-subtle)',
    borderColor: 'var(--kendo-color-success-emphasis)'
};

const App = () => {
    return (
        <nav aria-label="Product catalog">
            <Menu className="menu-styles-demo">
                <MenuItem text="Overview" cssClass="styled-item styled-item-primary">
                    <MenuItem text="Dashboard" />
                    <MenuItem text="Sales summary" />
                    <MenuItem text="Recent orders" />
                </MenuItem>
                <MenuItem text="Featured products" cssClass="styled-item styled-item-tertiary">
                    <MenuItem text="New arrivals" />
                    <MenuItem text="Best sellers" />
                    <MenuItem text="Seasonal picks" />
                </MenuItem>
                <MenuItem text="In stock" cssClass="styled-item" cssStyle={successStyle}>
                    <MenuItem text="Available now" />
                    <MenuItem text="Low stock" />
                    <MenuItem text="Back-ordered" />
                </MenuItem>
            </Menu>
        </nav>
    );
};
export default App;

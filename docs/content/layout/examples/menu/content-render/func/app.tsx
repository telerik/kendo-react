import * as React from 'react';
import { Menu, MenuItemModel } from '@progress/kendo-react-layout';
import './styles.css';

const CatalogPanel = ({ item }: { item: MenuItemModel }) => (
    <div className="catalog-panel">
        <h3 className="catalog-title">Browse the catalog</h3>
        <ul className="catalog-list">
            {item.items?.map((category) => (
                <li key={category.text} className="catalog-category">
                    <strong>{category.text}</strong>
                    <span className="catalog-description">{category.description}</span>
                </li>
            ))}
        </ul>
    </div>
);

const items: MenuItemModel[] = [
    {
        text: 'Products',
        contentRender: CatalogPanel,
        items: [
            { text: 'Scanners', description: 'Handheld and fixed barcode readers' },
            { text: 'Printers', description: 'Label and receipt printers' },
            { text: 'Tablets', description: 'Rugged devices for warehouse teams' },
            { text: 'Accessories', description: 'Docks, batteries, and mounts' }
        ]
    },
    {
        text: 'Solutions',
        items: [{ text: 'Retail' }, { text: 'Logistics' }, { text: 'Healthcare' }]
    },
    { text: 'Pricing' }
];

const App = () => (
    <nav aria-label="Store navigation">
        <Menu items={items} />
    </nav>
);

export default App;

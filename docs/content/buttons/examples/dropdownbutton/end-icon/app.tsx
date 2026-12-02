import * as React from 'react';
import { DropDownButton } from '@progress/kendo-react-buttons';
import { chevronDownIcon, gearIcon } from '@progress/kendo-svg-icons';

const items = [{ text: 'Profile' }, { text: 'Preferences' }, { text: 'Sign out' }];

const App = () => (
    <div className="k-d-flex k-flex-wrap k-gap-4">
        <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
        <DropDownButton text="Account" endSvgIcon={chevronDownIcon} items={items} />
        <DropDownButton text="Settings" svgIcon={gearIcon} endSvgIcon={chevronDownIcon} items={items} />
        <DropDownButton text="Actions" endIcon="chevron-down" items={items} />
    </div>
);

export default App;

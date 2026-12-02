import * as React from 'react';

import { DropDownButton } from '@progress/kendo-react-buttons';
import { gearIcon } from '@progress/kendo-svg-icons';
import { Checkbox, CheckboxChangeEvent } from '@progress/kendo-react-inputs';

interface Item {
    text: string;
    disabled?: boolean;
}

const initialItems: Item[] = [
    { text: 'My Profile', disabled: true },
    { text: 'Friend Requests' },
    { text: 'Account Settings' },
    { text: 'Support' },
    { text: 'Log Out' }
];

const App = () => {
    const [items, setItems] = React.useState<Item[]>(initialItems);

    const toggleDisabled = () => {
        setItems(items.map((item, index) => (index === 0 ? { ...item, disabled: !item.disabled } : item)));
    };

    return (
        <>
            <p>
                 <Checkbox
                    label="Toggle Disabled Item"
                    checked={items[0].disabled}
                    onChange={(event: CheckboxChangeEvent) => toggleDisabled()}
                />
            </p>
            <DropDownButton items={items} textField="text" svgIcon={gearIcon} text="User Settings" />
        </>
    );
};

export default App;

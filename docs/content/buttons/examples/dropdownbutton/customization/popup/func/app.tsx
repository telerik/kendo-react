import * as React from 'react';

import { DropDownButton } from '@progress/kendo-react-buttons';

import './styles.css';

const items: string[] = ['My Profile', 'Friend Requests', 'Account Settings', 'Support', 'Log Out'];
const App = () => {
    return (
        <DropDownButton
            popupSettings={{ animate: false, popupClass: 'my-popup' }}
            items={items}
            text="User Settings"
        />
    );
};
export default App;

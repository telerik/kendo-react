import * as React from 'react';

import { DropDownButton } from '@progress/kendo-react-buttons';

const items: string[] = ['My Profile', 'Friend Requests', 'Account Settings', 'Support', 'Log Out'];
const App = () => {
    return <DropDownButton items={items} text="User Settings" />;
};
export default App;

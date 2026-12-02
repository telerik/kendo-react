import * as React from 'react';
import { DropDownButton } from '@progress/kendo-react-buttons';
import { gearIcon, userIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const items = [{ text: 'My Profile' }, { text: 'Friend Requests' }, { text: 'Account Settings' }, { text: 'Support' }, { text: 'Log Out' }];

const App = () => {
    return (
        <div className="k-d-flex k-justify-content-center k-align-items-center" style={{ gap: 16 }}>
            <DropDownButton text="User Settings" svgIcon={gearIcon} buttonClass="custom-button" items={items} />
            <DropDownButton text="Profile" svgIcon={userIcon} buttonClass="custom-button" items={items} />
        </div>
    );
};

export default App;

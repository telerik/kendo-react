import * as React from 'react';

import { DropDownButton } from '@progress/kendo-react-buttons';
import { gearIcon } from '@progress/kendo-svg-icons';
import { Checkbox, CheckboxChangeEvent } from '@progress/kendo-react-inputs';

const items: string[] = ['My Profile', 'Friend Requests', 'Account Settings', 'Support', 'Log Out'];

const App = () => {
    const [isDisabled, setIsDisabled] = React.useState<boolean>(true);

    return (
        <div>
            <p>
                <Checkbox
                    label="Disabled"
                    checked={isDisabled}
                    onChange={(event: CheckboxChangeEvent) => setIsDisabled(event.value)}
                />
            </p>
            <DropDownButton items={items} disabled={isDisabled} svgIcon={gearIcon} text="User Settings" />
        </div>
    );
};

export default App;

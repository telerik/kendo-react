import * as React from 'react';
import { Window } from '@progress/kendo-react-dialogs';
import { Button } from '@progress/kendo-react-buttons';
import { Input } from '@progress/kendo-react-inputs';

const App = () => {
    const [visible, setVisible] = React.useState<boolean>(false);

    const toggleWindow = () => setVisible(!visible);

    return (
        <div className="example-wrapper">
            <Button type="button" id="open-window" onClick={toggleWindow}>
                Toggle Window
            </Button>
            {visible && (
                <Window title="Status" autoFocus={false} onClose={toggleWindow} initialHeight={250}>
                    <Input id="username" placeholder="Your Name" autoFocus={true} />
                </Window>
            )}
        </div>
    );
};

export default App;

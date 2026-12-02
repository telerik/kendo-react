import * as React from 'react';
import { Window } from '@progress/kendo-react-dialogs';
import { Button } from '@progress/kendo-react-buttons';

const HiddenButton = () => null;

const App = () => {
    const [visible, setVisible] = React.useState<boolean>(true);

    const toggleWindow = () => setVisible(!visible);

    return (
        <div>
            <Button type="button" onClick={toggleWindow} id="open-window">
                {visible ? 'Close' : 'Open'} Window
            </Button>
            {visible && (
                <Window
                    title="Status"
                    initialHeight={250}
                    minimizeButton={HiddenButton}
                    maximizeButton={HiddenButton}
                    onClose={toggleWindow}
                >
                    <p style={{ margin: '20px', textAlign: 'center' }}>
                        Only the Close button is rendered in the titlebar.
                    </p>
                </Window>
            )}
        </div>
    );
};
export default App;

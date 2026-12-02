import * as React from 'react';
import { Dialog, DialogActionsBar } from '@progress/kendo-react-dialogs';
import { Button } from '@progress/kendo-react-buttons';
import { EventLog } from '@docs-shared/EventLog';

const App = () => {
    const [visible, setVisible] = React.useState<boolean>(true);
    const [events, setEvents] = React.useState<string[]>([]);

    const log = (message: string) => setEvents((prev) => [message, ...prev]);

    const handleClose = () => {
        log('close: The Close button or Esc closed the Dialog');
        setVisible(false);
    };

    const handleCancel = () => {
        log('Cancel button click: The Dialog does not emit close');
        setVisible(false);
    };

    return (
        <EventLog events={events} onClear={() => setEvents([])}>
            <Button type="button" onClick={() => setVisible(true)} disabled={visible}>
                Open Dialog
            </Button>
            {visible && (
                <Dialog title="Delete Data" onClose={handleClose}>
                    <p style={{ margin: '25px', textAlign: 'center' }}>This action cannot be undone.</p>
                    <DialogActionsBar>
                        <Button type="button" onClick={handleCancel}>
                            Cancel
                        </Button>
                    </DialogActionsBar>
                </Dialog>
            )}
        </EventLog>
    );
};
export default App;

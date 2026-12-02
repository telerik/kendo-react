import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { TextArea, TextAreaChangeEvent } from '@progress/kendo-react-inputs';
import { saveAs, encodeBase64 } from '@progress/kendo-file-saver';
import './styles.css';

const initialNotes = `Meeting Notes — Q3 Planning
Date: 2026-08-27

- Reviewed roadmap for Q4
- Assigned action items to the team
- Scheduled follow-up for next Friday`;

const App = () => {
    const [notes, setNotes] = React.useState(initialNotes);
    const [saved, setSaved] = React.useState(false);
    const savedTimeoutRef = React.useRef<ReturnType<typeof setTimeout>>();

    React.useEffect(() => {
        return () => clearTimeout(savedTimeoutRef.current);
    }, []);

    const handleChange = (event: TextAreaChangeEvent) => {
        setNotes(String(event.value));
    };

    const handleSave = () => {
        const dataURI = 'data:text/plain;base64,' + encodeBase64(notes);
        saveAs(dataURI, 'meeting-notes.txt');

        clearTimeout(savedTimeoutRef.current);
        setSaved(true);
        savedTimeoutRef.current = setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="demo-container">
            <p className="info-banner">
                Edit the meeting notes below, then save them as a text file from a Base64-encoded data URI.
            </p>
            <TextArea className="preview" rows={6} value={notes} onChange={handleChange} />
            <div className="demo-actions">
                <Button themeColor="primary" onClick={handleSave}>
                    Save as Text File
                </Button>
                {saved && <span className="saved-hint">Saved as meeting-notes.txt</span>}
            </div>
        </div>
    );
};

export default App;

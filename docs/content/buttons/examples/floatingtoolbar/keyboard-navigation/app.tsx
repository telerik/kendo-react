import * as React from 'react';
import { Button, FloatingToolbar } from '@progress/kendo-react-buttons';
import { boldIcon, italicIcon, underlineIcon, undoIcon, redoIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const App = () => {
    const [bold, setBold] = React.useState(false);
    const [italic, setItalic] = React.useState(false);
    const [underline, setUnderline] = React.useState(false);

    return (
        <div className="keyboard-demo">
            <p className="keyboard-hint">
                Press <kbd>Tab</kbd> to focus the drag handle, then press <kbd>Tab</kbd> again to focus the tools. Use
                the <kbd>Arrow</kbd> keys, <kbd>Home</kbd>, and <kbd>End</kbd> to navigate between the tools and{' '}
                <kbd>Enter</kbd> to activate them. Press <kbd>M</kbd> to reposition the FloatingToolbar with the arrow
                keys.
            </p>
            <FloatingToolbar
                draggable={true}
                ariaLabel="Text formatting"
                containerAlign={{ horizontal: 'center', vertical: 'center' }}
            >
                <Button svgIcon={undoIcon} title="Undo" aria-label="Undo" />
                <Button svgIcon={redoIcon} title="Redo" aria-label="Redo" />
                <Button
                    svgIcon={boldIcon}
                    title="Bold"
                    aria-label="Bold"
                    togglable={true}
                    selected={bold}
                    onClick={() => setBold((current) => !current)}
                />
                <Button
                    svgIcon={italicIcon}
                    title="Italic"
                    aria-label="Italic"
                    togglable={true}
                    selected={italic}
                    onClick={() => setItalic((current) => !current)}
                />
                <Button
                    svgIcon={underlineIcon}
                    title="Underline"
                    aria-label="Underline"
                    togglable={true}
                    selected={underline}
                    onClick={() => setUnderline((current) => !current)}
                />
            </FloatingToolbar>
        </div>
    );
};

export default App;

import * as React from 'react';
import { TextArea, TextAreaChangeEvent } from '@progress/kendo-react-inputs';
import { Hint } from '@progress/kendo-react-labels';

const maxLines = 5;

const App = () => {
    const [value, setValue] = React.useState<string>('');

    const handleChange = (event: TextAreaChangeEvent) => {
        const lines = event.value.split(/\r\n|\r|\n/);

        // Keeps only the first lines when the user types or pastes more line breaks than allowed.
        setValue(lines.length > maxLines ? lines.slice(0, maxLines).join('\n') : event.value);
    };

    return (
        <div style={{ maxWidth: 400 }}>
            <label htmlFor="limited-textarea">Text (maximum five lines)</label>
            <TextArea
                id="limited-textarea"
                rows={maxLines}
                value={value}
                onChange={handleChange}
                ariaDescribedBy="line-count"
            />
            <Hint id="line-count">
                {value.split(/\r\n|\r|\n/).length}/{maxLines} lines
            </Hint>
        </div>
    );
};

export default App;

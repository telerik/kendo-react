import React from 'react';
import { SpeechToTextButton } from '@progress/kendo-react-buttons';
import { Checkbox, CheckboxChangeEvent } from '@progress/kendo-react-inputs';
import './styles.css';

const App = () => {
    const [isDisabled, setIsDisabled] = React.useState(true);

    return (
        <div className="example-container">
            <Checkbox label="Disabled" checked={isDisabled} onChange={(event: CheckboxChangeEvent) => setIsDisabled(event.value)} />
            <SpeechToTextButton disabled={isDisabled} />
        </div>
    );
};

export default App;

import * as React from 'react';
import { Button, SplitButton } from '@progress/kendo-react-buttons';

const items: string[] = ['Save as', 'Upload to drive'];

const App = () => {
    const [disabled, setDisabled] = React.useState(true);

    return (
        <div>
            <SplitButton disabled={disabled} items={items} text="Save" /> &nbsp;
            <Button onClick={() => setDisabled(!disabled)}>Toggle disabled</Button>
        </div>
    );
};

export default App;

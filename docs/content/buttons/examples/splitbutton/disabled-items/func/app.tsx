import * as React from 'react';

import { SplitButton } from '@progress/kendo-react-buttons';

interface Item {
    text: string;
    disabled?: boolean;
}

const items: Item[] = [{ text: 'Save as' }, { text: 'Upload to drive', disabled: true }, { text: 'Export as PDF' }];

const App = () => {
    return <SplitButton items={items} textField="text" text="Save" />;
};

export default App;

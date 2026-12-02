import * as React from 'react';
import { SegmentedControl } from '@progress/kendo-react-buttons';

const items = [
    { value: 'first', text: 'First' },
    { value: 'disabled', text: 'Disabled', disabled: true },
    { value: 'last', text: 'Last' }
];

const App = () => {
    const [value, setValue] = React.useState('first');

    return <SegmentedControl value={value} onChange={setValue} items={items} />;
};

export default App;

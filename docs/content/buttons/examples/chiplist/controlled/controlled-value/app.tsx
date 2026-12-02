import * as React from 'react';

import { ChipList, ChipListChangeEvent } from '@progress/kendo-react-buttons';
interface Fruit {
    text: string;
    value: string;
}

const fruitsData: Fruit[] = [
    { text: 'Berry', value: 'berry' },
    { text: 'Apple', value: 'apple' },
    { text: 'Strawberry', value: 'strawberry' },
    { text: 'Banana', value: 'banana' },
    { text: 'Kiwi', value: 'kiwi' }
];

const App = () => {
    const [value, setValue] = React.useState<string[]>(['berry']);
    const handleValueChange = (event: ChipListChangeEvent) => {
        setValue(event.value);
    };
    return (
        <div>
            <ChipList data={fruitsData} selection="multiple" onChange={handleValueChange} value={value} />
            <p>Selected values: {value.join(', ') || 'none'}</p>
        </div>
    );
};

export default App;

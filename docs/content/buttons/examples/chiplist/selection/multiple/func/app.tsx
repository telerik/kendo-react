import * as React from 'react';

import { ChipList } from '@progress/kendo-react-buttons';

interface Fruit {
    text: string;
    value: string;
}

const fruits: Fruit[] = [
    {
        text: 'Berry',
        value: 'berry'
    },
    {
        text: 'Apple',
        value: 'apple'
    },
    {
        text: 'Strawberry',
        value: 'strawberry'
    },
    {
        text: 'Banana',
        value: 'banana'
    },
    {
        text: 'Kiwi',
        value: 'kiwi'
    }
];

const App = () => {
    return <ChipList defaultData={fruits} selection="multiple" />;
};

export default App;

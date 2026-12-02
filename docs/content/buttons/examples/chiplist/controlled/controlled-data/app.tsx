import * as React from 'react';

import { ChipList, Chip, ChipListDataChangeEvent, ChipProps } from '@progress/kendo-react-buttons';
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
    const [fruits, setFruits] = React.useState(fruitsData);

    const handleDataChange = (event: ChipListDataChangeEvent) => {
        setFruits(event.value);
    };

    return (
        <ChipList
            data={fruits}
            selection="multiple"
            onDataChange={handleDataChange}
            chip={(props: ChipProps) => <Chip removable={true} {...props} />}
        />
    );
};

export default App;

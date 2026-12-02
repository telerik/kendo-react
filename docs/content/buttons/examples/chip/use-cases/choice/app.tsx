import * as React from 'react';
import { ChipList } from '@progress/kendo-react-buttons';
import { mapMarkerTargetIcon } from '@progress/kendo-svg-icons';

const fruits = [
    { text: 'Apple', value: 'apple', svgIcon: mapMarkerTargetIcon },
    { text: 'Strawberry', value: 'strawberry' },
    { text: 'Banana', value: 'banana', svgIcon: mapMarkerTargetIcon },
    { text: 'Kiwi', value: 'kiwi' }
];

const App = () => {
    return (
        <>
            <p>Single selection</p>
            <ChipList data={fruits} selection="single" defaultValue="apple" ariaLabel="Fruit selection" />

            <p>Multiple selection</p>
            <ChipList
                data={fruits}
                selection="multiple"
                defaultValue={['apple', 'strawberry']}
                ariaLabel="Fruit selection"
            />

            <p>None</p>
            <ChipList data={fruits} selection="none" ariaLabel="Fruit list" />
        </>
    );
};

export default App;

import * as React from 'react';
import { Chip } from '@progress/kendo-react-buttons';

const App = () => {
    const [fruits, setFruits] = React.useState(['Apple', 'Strawberry', 'Banana', 'Kiwi']);

    const removeFruit = (fruit: string) => {
        setFruits((current) => current.filter((item) => item !== fruit));
    };

    return (
        <div>
            <p>Passing a String</p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {fruits.map((fruit) => (
                    <Chip key={fruit} text={fruit} removable={true} onRemove={() => removeFruit(fruit)} />
                ))}
            </div>
        </div>
    );
};

export default App;

import * as React from 'react';
import { MultiSelect, MultiSelectChangeEvent } from '@progress/kendo-react-dropdowns';
import { Label } from '@progress/kendo-react-labels';

const sports = ['Baseball', 'Basketball', 'Cricket', 'Field Hockey', 'Football', 'Table Tennis', 'Tennis', 'Volleyball'];

const App = () => {
    const [value, setValue] = React.useState<string[]>(['Basketball']);

    const handleChange = (event: MultiSelectChangeEvent) => {
        setValue(event.value);
    };

    return (
        <div>
            <Label editorId="sports">Favorite sports</Label>
            <br />
            <MultiSelect
                id="sports"
                data={sports}
                value={value}
                onChange={handleChange}
                inputAttributes={{ readOnly: true }}
                style={{ width: '300px' }}
                placeholder="Select sports"
            />
        </div>
    );
};

export default App;

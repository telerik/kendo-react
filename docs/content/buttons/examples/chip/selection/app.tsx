import * as React from 'react';
import { Chip } from '@progress/kendo-react-buttons';

const avatarImage = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/dropdowns/contacts/SPLIR.jpg';

const App = () => {
    const [selected, setSelected] = React.useState(false);

    return (
        <Chip
            text="Peter"
            value="peter"
            avatar={{ image: avatarImage, imageAlt: 'User avatar', rounded: 'circle' }}
            selected={selected}
            onClick={() => setSelected((prev) => !prev)}
        />
    );
};

export default App;

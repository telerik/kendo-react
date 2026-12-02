import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';

import './styles.css';

const App = () => {
    return (
        <div className="example">
            <Button fillMode="solid">Solid</Button>
            <Button fillMode="flat">Flat</Button>
            <Button fillMode="outline">Outline</Button>
            <Button fillMode="clear">Clear</Button>
            <Button fillMode="link">Link</Button>
        </div>
    );
};

export default App;

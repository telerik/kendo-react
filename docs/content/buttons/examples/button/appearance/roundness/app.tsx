import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';

import './styles.css';

const App = () => {
    return (
        <div className="example">
            <Button rounded="small">Small</Button>
            <Button rounded="medium">Medium</Button>
            <Button rounded="large">Large</Button>
            <Button rounded="full">Full</Button>
            <Button rounded="none">No Roundness</Button>
            <Button rounded="none" className="custom-rounded">
                Custom
            </Button>
        </div>
    );
};

export default App;

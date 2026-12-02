import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';

import './styles.css';

const App = () => {
    return (
        <div className="example">
            <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.5.0/css/font-awesome.min.css" />
            <div>
                <p>FontAwesome Library</p>
                <Button iconClass="fa fa-taxi">Take a Taxi</Button>
                <Button iconClass="fa fa-taxi" title="Take a Taxi" />
            </div>
        </div>
    );
};

export default App;

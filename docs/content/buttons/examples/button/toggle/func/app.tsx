import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';

import './styles.css';

const App = () => {
    return (
        <div className="example">
            <div>
                <p>Default Toggleable Button</p>
                <Button togglable={true} themeColor="primary">
                    Petrol
                </Button>
                <Button togglable={true}>Diesel</Button>
            </div>
            <div>
                <p>Flat Toggleable Button</p>
                <Button togglable={true} fillMode="flat" themeColor="primary">
                    Petrol
                </Button>
                <Button togglable={true} fillMode="flat">
                    Diesel
                </Button>
            </div>
            <div>
                <p>Outline Toggleable Button</p>
                <Button togglable={true} fillMode="outline" themeColor="primary">
                    Petrol
                </Button>
                <Button togglable={true} fillMode="outline">
                    Diesel
                </Button>
            </div>
        </div>
    );
};

export default App;

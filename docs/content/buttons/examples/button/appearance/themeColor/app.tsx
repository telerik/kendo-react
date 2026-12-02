import * as React from 'react';

import { Button, ButtonProps } from '@progress/kendo-react-buttons';

import './styles.css';

const themeColors: NonNullable<ButtonProps['themeColor']>[] = [
    'base',
    'primary',
    'secondary',
    'tertiary',
    'info',
    'success',
    'warning',
    'error',
    'inverse'
];

const App = () => {
    return (
        <div className="example">
            {themeColors.map((color) => (
                <Button key={color} themeColor={color}>
                    {color.charAt(0).toUpperCase() + color.slice(1)}
                </Button>
            ))}
        </div>
    );
};

export default App;

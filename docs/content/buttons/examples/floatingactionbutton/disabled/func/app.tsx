import * as React from 'react';
import { Button, FloatingActionButton } from '@progress/kendo-react-buttons';
import { bellIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const App = () => {
    const [disabled, setDisabled] = React.useState<boolean>(true);

    return (
        <>
            <Button onClick={() => setDisabled(!disabled)}>{disabled ? 'Enable' : 'Disable'}</Button>
            <br />
            <FloatingActionButton svgIcon={bellIcon} className="static-fab" disabled={disabled} />
        </>
    );
};

export default App;

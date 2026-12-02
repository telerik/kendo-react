import * as React from 'react';
import { Button, ButtonGroup } from '@progress/kendo-react-buttons';

const App = () => {
    const [disabled, setDisabled] = React.useState<boolean>(true);

    return (
        <>
            <div className="row example-wrapper">
                <div className="col-xs-12 col-sm-6 example-col">
                    <p>Disabled ButtonGroup</p>
                    <ButtonGroup disabled={disabled}>
                        <Button togglable={true}>Bold</Button>
                        <Button togglable={true}>Italic</Button>
                        <Button togglable={true}>Underline</Button>
                    </ButtonGroup>
                </div>
                <div className="col-xs-12 col-sm-6 example-col">
                    <p>ButtonGroup with Disabled Button</p>
                    <ButtonGroup>
                        <Button togglable={true}>Bold</Button>
                        <Button togglable={true} disabled={disabled}>
                            Italic
                        </Button>
                        <Button togglable={true}>Underline</Button>
                    </ButtonGroup>
                </div>
            </div>
            <Button themeColor="primary" onClick={() => setDisabled(!disabled)}>
                Toggle Disabled States
            </Button>
        </>
    );
};

export default App;

import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';
import { Checkbox, CheckboxChangeEvent } from '@progress/kendo-react-inputs';

import './styles.css';

const App = () => {
    const [isDisabled, setIsDisabled] = React.useState<boolean>(true);

    return (
        <div>
            <Checkbox
                label="Disabled"
                checked={isDisabled}
                onChange={(event: CheckboxChangeEvent) => setIsDisabled(event.value)}
            />
            <div className="example">
                <div>
                    <p>Default Disabled Button</p>
                    <Button themeColor="primary" disabled={isDisabled}>
                        Apply
                    </Button>
                    <Button disabled={isDisabled}>Cancel</Button>
                </div>
                <div>
                    <p>Flat Disabled Button</p>
                    <Button fillMode="flat" themeColor="primary" disabled={isDisabled}>
                        Apply
                    </Button>
                    <Button fillMode="flat" disabled={isDisabled}>
                        Cancel
                    </Button>
                </div>
                <div>
                    <p>Outline Disabled Button</p>
                    <Button fillMode="outline" themeColor="primary" disabled={isDisabled}>
                        Apply
                    </Button>
                    <Button fillMode="outline" disabled={isDisabled}>
                        Cancel
                    </Button>
                </div>
                <div>
                    <p>Link Disabled Button</p>
                    <Button fillMode="link" themeColor="primary" disabled={isDisabled}>
                        Apply
                    </Button>
                    <Button fillMode="link" disabled={isDisabled}>
                        Cancel
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default App;

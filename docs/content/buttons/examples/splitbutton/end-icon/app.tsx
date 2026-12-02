import * as React from 'react';
import { SplitButton } from '@progress/kendo-react-buttons';
import { checkIcon, saveIcon } from '@progress/kendo-svg-icons';

const items = [{ text: 'Save as' }, { text: 'Save a copy' }];

const App = () => (
    <div className="k-d-flex k-flex-wrap k-gap-4">
        <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
        <SplitButton text="Save" endSvgIcon={checkIcon} items={items} />
        <SplitButton text="Save report" svgIcon={saveIcon} endSvgIcon={checkIcon} items={items} />
        <SplitButton text="Save" endIcon="check" items={items} />
    </div>
);

export default App;

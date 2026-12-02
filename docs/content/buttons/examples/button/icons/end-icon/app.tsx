import * as React from 'react';
import { Button, ButtonGroup } from '@progress/kendo-react-buttons';
import { chevronRightIcon, downloadIcon } from '@progress/kendo-svg-icons';

const App = () => (
    <div className="k-d-flex k-flex-col k-gap-4 k-align-items-start">
        <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
        <Button endSvgIcon={chevronRightIcon}>Continue</Button>
        <Button svgIcon={downloadIcon} endSvgIcon={chevronRightIcon}>Download report</Button>
        <Button endIcon="chevron-right">Continue with a font icon</Button>
        <ButtonGroup>
            <Button endSvgIcon={chevronRightIcon}>Details</Button>
            <Button endSvgIcon={downloadIcon}>Export</Button>
        </ButtonGroup>
    </div>
);

export default App;

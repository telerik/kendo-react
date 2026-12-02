import * as React from 'react';
import { SmartPasteButton } from '@progress/kendo-react-buttons';
import { checkIcon, sparklesIcon } from '@progress/kendo-svg-icons';

const App = () => (
    <div className="k-d-flex k-flex-wrap k-gap-4">
        <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
        <SmartPasteButton endSvgIcon={checkIcon}>Smart Paste</SmartPasteButton>
        <SmartPasteButton svgIcon={sparklesIcon} endSvgIcon={checkIcon}>
            Smart Paste with a custom icon
        </SmartPasteButton>
        <SmartPasteButton endIcon="check">Smart Paste with a font icon</SmartPasteButton>
    </div>
);

export default App;

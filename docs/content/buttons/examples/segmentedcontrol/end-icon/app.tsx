import * as React from 'react';
import { SegmentedControl } from '@progress/kendo-react-buttons';
import { checkIcon, downloadIcon, eyeIcon } from '@progress/kendo-svg-icons';

const items = [
    { value: 'preview', text: 'Preview', svgIcon: eyeIcon, endSvgIcon: checkIcon },
    { value: 'export', text: 'Export', endSvgIcon: downloadIcon },
    { value: 'details', text: 'Details', endIcon: 'chevron-right' }
];

const App = () => (
    <>
        <link rel="stylesheet" href="https://unpkg.com/@progress/kendo-font-icons@5/dist/index.css" />
        <SegmentedControl items={items} defaultValue="preview" />
    </>
);

export default App;

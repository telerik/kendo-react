import * as React from 'react';

import { DropDownButton } from '@progress/kendo-react-buttons';
import { clipboardIcon, copyIcon, cutIcon, redoIcon, SVGIcon, undoIcon } from '@progress/kendo-svg-icons';

interface Item {
    actionName: string;
    svgIcon: SVGIcon;
    disabled?: boolean;
}

const items: Item[] = [
    {
        actionName: 'Undo',
        svgIcon: undoIcon
    },
    {
        actionName: 'Redo',
        svgIcon: redoIcon,
        disabled: true
    },
    {
        actionName: 'Cut',
        svgIcon: cutIcon
    },
    {
        actionName: 'Copy',
        svgIcon: copyIcon
    },
    {
        actionName: 'Paste',
        svgIcon: clipboardIcon
    }
];

const App = () => {
    return <DropDownButton textField="actionName" items={items} text="Edit" />;
};

export default App;

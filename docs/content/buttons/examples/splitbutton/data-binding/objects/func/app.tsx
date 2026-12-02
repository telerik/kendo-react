import * as React from 'react';

import { SplitButton } from '@progress/kendo-react-buttons';
import { clipboardHtmlIcon, clipboardIcon, clipboardMarkdownIcon, clipboardTextIcon, SVGIcon } from '@progress/kendo-svg-icons';

interface Item {
    actionName: string;
    svgIcon?: SVGIcon;
    disabled?: boolean;
}

const items: Item[] = [
    {
        actionName: 'Keep Text Only',
        svgIcon: clipboardTextIcon
    },
    {
        actionName: 'Paste as HTML',
        svgIcon: clipboardHtmlIcon
    },
    {
        actionName: 'Paste Markdown',
        svgIcon: clipboardMarkdownIcon
    },
    {
        actionName: 'Set Default Paste',
        disabled: true
    }
];
const App = () => {
    return <SplitButton textField="actionName" items={items} text="Paste" svgIcon={clipboardIcon} />;
};
export default App;

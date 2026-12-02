import * as React from 'react';

import { FloatingActionButton } from '@progress/kendo-react-buttons';
import { calendarIcon, envelopeIcon, fileTxtIcon, shareIcon } from '@progress/kendo-svg-icons';
import { SVGIcon } from '@progress/kendo-react-common';

interface Item {
    svgIcon: SVGIcon;
    text: string;
    disabled?: boolean;
}

const items: Item[] = [
    { svgIcon: envelopeIcon, text: 'Email', disabled: true },
    { svgIcon: calendarIcon, text: 'Event' },
    { svgIcon: fileTxtIcon, text: 'Note' }
];

const App = () => {
    return <FloatingActionButton svgIcon={shareIcon} text="Share" items={items} />;
};

export default App;

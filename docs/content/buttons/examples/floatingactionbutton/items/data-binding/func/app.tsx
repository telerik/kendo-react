import * as React from 'react';

import { FloatingActionButton } from '@progress/kendo-react-buttons';
import {
    bellIcon,
    calendarIcon,
    envelopeIcon,
    fileTxtIcon,
    linkedinIcon,
    pinterestIcon,
    plusIcon,
    shareIcon,
    SVGIcon,
    xLogoIcon
} from '@progress/kendo-svg-icons';

interface Item {
    svgIcon?: SVGIcon;
    text?: string;
}

const textItems: Item[] = [{ text: 'Add' }, { text: 'Edit' }, { text: 'Save' }];

const iconTextItems: Item[] = [
    { svgIcon: envelopeIcon, text: 'Email' },
    { svgIcon: calendarIcon, text: 'Event' },
    { svgIcon: fileTxtIcon, text: 'Note' }
];

const iconItems: Item[] = [{ svgIcon: linkedinIcon }, { svgIcon: xLogoIcon }, { svgIcon: pinterestIcon }];

const App = () => {
    return (
        <div className="example">
            <FloatingActionButton
                svgIcon={plusIcon}
                align={{ horizontal: 'start', vertical: 'bottom' }}
                items={textItems}
            />
            <FloatingActionButton
                svgIcon={shareIcon}
                text="Share"
                align={{ horizontal: 'center', vertical: 'bottom' }}
                items={iconTextItems}
            />
            <FloatingActionButton
                svgIcon={bellIcon}
                align={{ horizontal: 'end', vertical: 'bottom' }}
                items={iconItems}
            />
        </div>
    );
};

export default App;

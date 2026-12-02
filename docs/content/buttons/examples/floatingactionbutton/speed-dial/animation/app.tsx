import * as React from 'react';
import { FloatingActionButton } from '@progress/kendo-react-buttons';
import { facebookIcon, pinterestIcon, shareIcon, xLogoIcon } from '@progress/kendo-svg-icons';
import { useConfigurator } from '@docs-shared/configurator';

const items = [
    { text: 'Twitter', svgIcon: xLogoIcon },
    { text: 'Facebook', svgIcon: facebookIcon },
    { text: 'Pinterest', svgIcon: pinterestIcon }
];

const App = () => {
    const config = useConfigurator({
        sections: [
            {
                label: 'Popup Animation',
                controls: [
                    { type: 'switch', name: 'animate', label: 'Animate', defaultValue: true },
                    { type: 'numericTextBox', name: 'openDuration', min: 0, step: 50, defaultValue: 300 },
                    { type: 'numericTextBox', name: 'closeDuration', min: 0, step: 50, defaultValue: 300 }
                ]
            }
        ]
    }) as { animate: boolean; openDuration: number; closeDuration: number };

    const animate = config.animate
        ? { openDuration: config.openDuration, closeDuration: config.closeDuration }
        : false;

    return (
        <div className="example">
            <FloatingActionButton items={items} popupSettings={{ animate }} svgIcon={shareIcon} />
        </div>
    );
};

export default App;

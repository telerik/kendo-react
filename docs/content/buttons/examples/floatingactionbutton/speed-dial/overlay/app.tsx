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
                label: 'Overlay',
                controls: [{ type: 'switch', name: 'modal', label: 'Modal', defaultValue: true }]
            }
        ]
    }) as { modal: boolean };

    return (
        <div className="example">
            <FloatingActionButton items={items} modal={config.modal} svgIcon={shareIcon} />
        </div>
    );
};

export default App;

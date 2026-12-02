import * as React from 'react';

import { SmartPasteButton, SmartPasteButtonProps } from '@progress/kendo-react-buttons';
import {
    useConfigurator,
    sizeOptions,
    roundedOptions,
    fillModeOptions,
    themeColorOptions
} from '@docs-shared/configurator';

const App = () => {
    const config = useConfigurator({
        sections: [
            {
                label: 'Size',
                controls: [
                    {
                        type: 'segmented',
                        name: 'size',
                        options: sizeOptions(['default', 'xs', 'small', 'medium', 'large']),
                        defaultValue: 'default'
                    }
                ]
            },
            {
                label: 'Roundness',
                controls: [
                    {
                        type: 'segmented',
                        name: 'rounded',
                        options: roundedOptions(['default', 'small', 'medium', 'large', 'full', 'none']),
                        defaultValue: 'default'
                    }
                ]
            },
            {
                label: 'Fill Mode',
                controls: [
                    {
                        type: 'segmented',
                        name: 'fillMode',
                        options: fillModeOptions(['default', 'solid', 'flat', 'outline', 'clear', 'link']),
                        defaultValue: 'default'
                    }
                ]
            },
            {
                label: 'Theme Color',
                controls: [
                    {
                        type: 'dropdown',
                        name: 'themeColor',
                        options: themeColorOptions(),
                        defaultValue: 'base'
                    }
                ]
            }
        ]
    }) as {
        size: SmartPasteButtonProps['size'];
        themeColor: SmartPasteButtonProps['themeColor'];
        fillMode: SmartPasteButtonProps['fillMode'];
        rounded: SmartPasteButtonProps['rounded'];
    };

    return (
        <div className="example-wrapper-center">
            <SmartPasteButton
                size={config.size}
                rounded={config.rounded}
                fillMode={config.fillMode}
                themeColor={config.themeColor}
            >
                Smart Paste
            </SmartPasteButton>
        </div>
    );
};

export default App;

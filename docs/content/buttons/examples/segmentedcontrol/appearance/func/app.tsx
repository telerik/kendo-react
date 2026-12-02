import * as React from 'react';

import { SegmentedControl, SegmentedControlProps } from '@progress/kendo-react-buttons';
import { useConfigurator, sizeOptions, roundedOptions } from '@docs-shared/configurator';

const items = [
    { value: 'day', text: 'Day' },
    { value: 'week', text: 'Week' },
    { value: 'month', text: 'Month' }
];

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
                        options: roundedOptions(['default', 'none', 'small', 'medium', 'large', 'full']),
                        defaultValue: 'default'
                    }
                ]
            }
        ]
    }) as {
        size: SegmentedControlProps['size'];
        rounded: SegmentedControlProps['rounded'];
    };

    return (
        <div className="example-wrapper-center">
            <SegmentedControl size={config.size} rounded={config.rounded} items={items} defaultValue="day" />
        </div>
    );
};

export default App;

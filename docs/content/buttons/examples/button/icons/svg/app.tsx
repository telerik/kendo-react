import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';
import { SvgIcon } from '@progress/kendo-react-common';
import { sparklesIcon, starIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const variantOptions = [
    { label: 'Default', value: undefined },
    { label: 'Solid', value: 'solid' },
    { label: 'Outline', value: 'outline' },
    { label: 'Duotone', value: 'duotone' }
];

const App = () => {
    return (
        <div className="svg-icon-button-demo">
            <div className="svg-icon-demo-section">
                <span className="svg-icon-demo-label">Default SVG Icon</span>
                <Button svgIcon={sparklesIcon}>Events</Button>
            </div>
            <div className="svg-icon-demo-section">
                <span className="svg-icon-demo-label">SVG Icon Variants</span>
                <div className="svg-icon-variants">
                    {variantOptions.map((variant) => (
                        <Button
                            key={variant.label}
                            prefix={<SvgIcon icon={starIcon} variant={variant.value} />}
                            fillMode="solid"
                        >
                            {variant.label}
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default App;

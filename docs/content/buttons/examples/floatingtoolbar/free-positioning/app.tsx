import * as React from 'react';
import { Button, ToolbarItem, FloatingToolbar } from '@progress/kendo-react-buttons';
import { RadioGroup, RadioGroupChangeEvent } from '@progress/kendo-react-inputs';
import { alignCenterIcon, alignLeftIcon, alignRightIcon } from '@progress/kendo-svg-icons';

import './styles.css';

type Horizontal = 'left' | 'center' | 'right';
type Vertical = 'top' | 'center' | 'bottom';

const horizontalOptions = [
    { value: 'left', label: 'Left' },
    { value: 'center', label: 'Center' },
    { value: 'right', label: 'Right' }
];

const verticalOptions = [
    { value: 'top', label: 'Top' },
    { value: 'center', label: 'Center' },
    { value: 'bottom', label: 'Bottom' }
];

const App = () => {
    const [stage, setStage] = React.useState<HTMLDivElement | null>(null);
    const [horizontal, setHorizontal] = React.useState<Horizontal>('center');
    const [vertical, setVertical] = React.useState<Vertical>('bottom');

    return (
        <div className="free-positioning-demo">
            <div className="free-positioning-configurator">
                <div className="free-positioning-config-field">
                    <span id="free-positioning-horizontal-label" className="free-positioning-config-label">
                        Horizontal
                    </span>
                    <RadioGroup
                        layout="horizontal"
                        data={horizontalOptions}
                        value={horizontal}
                        onChange={(event: RadioGroupChangeEvent) => setHorizontal(event.value as Horizontal)}
                        ariaLabelledBy="free-positioning-horizontal-label"
                    />
                </div>
                <div className="free-positioning-config-field">
                    <span id="free-positioning-vertical-label" className="free-positioning-config-label">
                        Vertical
                    </span>
                    <RadioGroup
                        layout="horizontal"
                        data={verticalOptions}
                        value={vertical}
                        onChange={(event: RadioGroupChangeEvent) => setVertical(event.value as Vertical)}
                        ariaLabelledBy="free-positioning-vertical-label"
                    />
                </div>
            </div>
            <div ref={setStage} className="free-positioning-stage">
                <div className="free-positioning-document">
                    <h3 className="free-positioning-document-title">Q3 Portfolio Review</h3>
                    <p className="free-positioning-document-text">
                        Net asset value increased by 4.2% over the quarter, driven primarily by strong returns across
                        the energy and logistics holdings, while fixed-income positions stayed flat against the
                        benchmark.
                    </p>
                    <p className="free-positioning-document-text">
                        Operating expenses remained within budget, and the liquidity ratio ended the period above the
                        internal target. The investment committee recommends keeping the current allocation through the
                        next quarter.
                    </p>
                </div>
                {stage && (
                    <FloatingToolbar
                        className="free-positioning-toolbar"
                        appendTo={stage}
                        containerAlign={{ horizontal, vertical }}
                        ariaLabel="Text alignment tools"
                    >
                        <ToolbarItem>
                            <Button svgIcon={alignLeftIcon} title="Align left" togglable={true} />
                        </ToolbarItem>
                        <ToolbarItem>
                            <Button svgIcon={alignCenterIcon} title="Align center" togglable={true} />
                        </ToolbarItem>
                        <ToolbarItem>
                            <Button svgIcon={alignRightIcon} title="Align right" togglable={true} />
                        </ToolbarItem>
                    </FloatingToolbar>
                )}
            </div>
        </div>
    );
};

export default App;

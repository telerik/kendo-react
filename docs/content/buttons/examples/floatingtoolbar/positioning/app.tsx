import * as React from 'react';
import { Button, FloatingToolbar, ToolbarItem } from '@progress/kendo-react-buttons';
import { RadioGroup, RadioGroupChangeEvent } from '@progress/kendo-react-inputs';
import { boldIcon, foregroundColorIcon, italicIcon, underlineIcon } from '@progress/kendo-svg-icons';

import './styles.css';

type Position = 'top' | 'bottom' | 'left' | 'right';

const positionOptions = [
    { value: 'top', label: 'Top' },
    { value: 'bottom', label: 'Bottom' },
    { value: 'left', label: 'Left' },
    { value: 'right', label: 'Right' }
];

const TextEditorTools = () => (
    <>
        <ToolbarItem>
            <Button fillMode="flat" svgIcon={boldIcon} title="Bold" togglable={true} />
        </ToolbarItem>
        <ToolbarItem>
            <Button fillMode="flat" svgIcon={italicIcon} title="Italic" togglable={true} />
        </ToolbarItem>
        <ToolbarItem>
            <Button fillMode="flat" svgIcon={underlineIcon} title="Underline" togglable={true} />
        </ToolbarItem>
        <ToolbarItem>
            <Button fillMode="flat" svgIcon={foregroundColorIcon} title="Font color" />
        </ToolbarItem>
    </>
);

const App = () => {
    const [anchor, setAnchor] = React.useState<HTMLSpanElement | null>(null);
    const [position, setPosition] = React.useState<Position>('top');

    return (
        <div className="positioning-demo">
            <div className="positioning-configurator">
                <span id="positioning-config-label" className="positioning-config-label">
                    Position
                </span>
                <RadioGroup
                    layout="horizontal"
                    data={positionOptions}
                    value={position}
                    onChange={(event: RadioGroupChangeEvent) => setPosition(event.value as Position)}
                    ariaLabelledBy="positioning-config-label"
                />
            </div>
            <div className="positioning-stage">
                <div className="positioning-document">
                    <h3 className="positioning-document-title">Q3 Portfolio Review</h3>
                    <p className="positioning-document-text">
                        Net asset value increased by 4.2% over the quarter, driven primarily by{' '}
                        <span ref={setAnchor} className="positioning-anchor">
                            strong returns across the energy and logistics holdings
                        </span>
                        , while fixed-income positions stayed flat against the benchmark.
                    </p>
                </div>
                {anchor && (
                    <FloatingToolbar
                        anchor={anchor}
                        position={position}
                        className="positioning-toolbar"
                        ariaLabel="Text formatting tools"
                    >
                        <TextEditorTools />
                    </FloatingToolbar>
                )}
            </div>
        </div>
    );
};

export default App;
